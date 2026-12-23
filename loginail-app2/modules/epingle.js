/* ===== 22/11 (Marie) : rester appuyée sur une cliente de la liste (dans tous les tris) → petit menu Épingler · Modifier · Supprimer.
   Les clientes épinglées s'affichent en haut de la liste, dans « Épinglées » (20/12 : elles quittent leur lettre).
   L'épingle est gardée dans le compte (comme l'ordre des carrés de la fiche) : même liste sur tous ses appareils. ===== */
(function () {
  /* 22/11 (Marie : « Oui, corrige ») : l'enregistrement dans le compte ne partait jamais (window.sb n'existe pas, sb est un const).
     - le téléphone garde les CHANGEMENTS pas encore envoyés ({ id: épinglée ou non }), jamais une liste entière qui écraserait celle d'un autre téléphone ;
     - avant d'écrire, on relit le compte et on y applique ces changements ;
     - les épingles d'avant la correction, jamais envoyées, montent toutes seules à la 1re ouverture ;
     - 50 au plus dans le compte : cette liste voyage dans chaque demande au serveur, trop longue elle bloquerait l'appli. */
  const MAX = 50, MEM = {};
  const demo = () => !!window.SB_DEMO;
  const cle = () => "loginail-epingle-" + ((S.user && S.user.id) || "x"), cleA = () => cle() + "-attente";
  const prend = k => { if (k in MEM) return MEM[k]; try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  const garde = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); delete MEM[k]; } catch (e) { MEM[k] = v; } };
  const duTel = () => { const l = prend(cle()); return Array.isArray(l) ? l : []; };
  const duCompte = u => { const l = u && u.user_metadata && u.user_metadata.clientes_epinglees; return Array.isArray(l) ? l : []; };
  const attente = () => { const a = prend(cleA()); return a ? a : Object.fromEntries(duTel().slice().reverse().map(id => [id, true])); };
  const applique = (l, a) => Object.keys(a).filter(id => a[id] && !l.includes(id)).reverse().concat(l.filter(id => a[id] !== false));
  const lit = () => !S.user ? [] : demo() ? duTel() : applique(duCompte(S.user), attente());

  let enCours = false, encore = false;
  async function accorde() {
    if (!S.user || demo()) return;
    if (enCours) { encore = true; return; }
    enCours = true;
    const qui = S.user.id, pareil = () => !!S.user && S.user.id === qui;
    try {
      const { data, error } = await sb.auth.getUser();
      if (error || !data || !data.user || data.user.id !== qui || !pareil()) return;
      const base = duCompte(data.user), envoi = attente(), tout = applique(base, envoi);
      /* trop d'épingles : celles qui dépassent restent dans ce téléphone */
      let place = Math.max(0, MAX - base.filter(id => envoi[id] !== false).length);
      const pris = {};
      Object.keys(envoi).reverse().forEach(id => { if (envoi[id] === false || base.includes(id)) pris[id] = envoi[id]; else if (place > 0) { place--; pris[id] = true; } });
      const l = tout.filter(id => base.includes(id) || pris[id]);
      if (l.join() !== base.join()) {
        const r = await sb.auth.updateUser({ data: { clientes_epinglees: l } });
        if (r.error) return;
      }
      if (!pareil()) return;
      const avant = lit().join(), reste = attente();   /* elle a pu épingler pendant l'envoi */
      Object.keys(pris).forEach(id => { if (reste[id] === pris[id]) delete reste[id]; });
      S.user.user_metadata = Object.assign({}, S.user.user_metadata, { clientes_epinglees: l });
      garde(cleA(), reste); garde(cle(), applique(l, reste));
      if (lit().join() !== avant && S.onglet === "cl" && !E.classList.contains("fe") && !document.querySelector(".ep-menu")) rendu();
    } catch (e) { console.warn(e); }   /* sans réseau : ça repartira à la prochaine ouverture */
    finally { enCours = false; if (encore) { encore = false; accorde(); } }
  }
  const change = (id, on) => {
    if (demo()) { const l = duTel().filter(x => x !== id); garde(cle(), on ? [id].concat(l) : l); return; }
    const a = attente(); delete a[id]; a[id] = on;
    garde(cleA(), a); garde(cle(), applique(duCompte(S.user), a));
    accorde();
  };
  document.addEventListener("loginail-pret", accorde);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && S.pret) accorde(); });
  addEventListener("online", () => { if (S.pret) accorde(); });
  const PIN = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4h6l-1 5 3 3v2H7v-2l3-3z"/><path d="M12 14v6"/></svg>';
  const IC = { crayon: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19z"/></svg>',
    poubelle: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7h14M9 7V5h6v2M7 7l1 13h8l1-13"/></svg>' };

  const st = document.createElement("style");
  st.textContent = `.ep-groupe{margin-top:14px}.ep-titre{display:flex;align-items:center;gap:6px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#8A817A;margin:0 4px 6px}
.ep-titre svg{width:13px;height:13px}
.cli .ep-mark{display:inline-flex;vertical-align:-2px;margin-left:5px;opacity:.45}.cli .ep-mark svg{width:13px;height:13px}
.cli.ep-tenu{transform:scale(.97);background:rgba(30,28,27,.05)!important;transition:transform .2s ease .13s,background .2s .13s}
.ep-voile{position:fixed;inset:0;z-index:300;background:rgba(30,20,22,.18);animation:epv .18s ease both}@keyframes epv{from{opacity:0}}
.ep-menu{position:fixed;z-index:301;left:22px;right:22px;max-width:280px;background:#fff;border-radius:18px;padding:6px;box-shadow:0 22px 50px -18px rgba(0,0,0,.45);animation:epm .2s cubic-bezier(.2,.85,.25,1) both;transform-origin:top left}
@keyframes epm{from{opacity:0;transform:scale(.92)}}
.ep-menu .ep-nom{font-size:12.5px;color:#8A817A;padding:8px 12px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ep-menu button{display:flex;align-items:center;gap:11px;width:100%;border:0;background:none;padding:12px;border-radius:12px;font:inherit;font-size:15px;color:var(--v-fonce,#1E1C1B);text-align:left}
/* 22/11 (Marie : écran bleu « Copier · Traduire · Partager ») : le voile et le menu sont posés dans body, hors de .ecran qui coupe la sélection ;
   l'iPhone sélectionnait donc tout l'écran. On la coupe sur eux, sur la liste, et partout tant que le doigt ou le menu est là. */
.cli,.cli *,.ep-voile,.ep-menu,.ep-menu *,.sup-fond,.sup-fond *,html.ep-appui,html.ep-appui *{-webkit-user-select:none!important;user-select:none!important;-webkit-touch-callout:none!important}
.ep-menu button:active{background:#F4EFEA}.ep-menu button.rouge{color:#A33A2E}`;
  document.head.appendChild(st);

  /* 1 · la liste : « Épinglées » en haut (pas pendant une recherche) et une petite épingle à côté du nom */
  const cl0 = VUES.cl;
  VUES.cl = () => { const h = cl0(), l = lit(); if (!l.length) return h;
    const t = document.createElement("template"); t.innerHTML = h; const f = t.content;
    f.querySelectorAll(".cli[data-cli]").forEach(r => { if (l.includes(r.dataset.cli)) { const b = r.querySelector(".t b"); if (b && !b.querySelector(".ep-mark")) b.insertAdjacentHTML("beforeend", `<span class="ep-mark">${PIN}</span>`); } });
    const premier = f.querySelector(".v-groupe, .v-liste, .carte");
    if (!S.cherche.trim() && S.tri === "az" && premier) {   /* 11/12 (Marie : Ambre en double dans « Anniversaire ce mois ») : « Épinglées » seulement dans A à Z ; un tri montre juste ses clientes */
     const lignes = l.map(id => f.querySelector(`.cli[data-cli="${id}"]`)).filter(Boolean);
      /* 20/12 (Marie : « si je m'appelle Marie et que je suis épinglée, il faut pas que je sois dans le M ») : l'épinglée QUITTE sa lettre et va seulement
         dans « Épinglées » (avant : copiée en haut ET restée dans sa lettre) ; une lettre qui se retrouve vide disparaît (et grisée sur le côté) */
      if (lignes.length) { const g = document.createElement("div"); g.className = "ep-groupe"; g.innerHTML = `<div class="v-lettre">Épinglées</div><div class="liste v-liste"></div>`;
        (premier.closest(".v-groupe") || premier).before(g);
        lignes.forEach(r => { const gr = r.closest(".v-groupe"); r.removeAttribute("id"); g.lastChild.appendChild(r);
          if (gr && !gr.querySelector(".cli[data-cli]")) gr.remove(); }); } }
    const d = document.createElement("div"); d.appendChild(f); return d.innerHTML; };

  /* 2 · l'appui long */
  let T = null, OUVERT = false, X0 = 0, Y0 = 0, LIGNE = null, BLOQUE = 0;
  const racine = document.documentElement, sansBleu = () => { const s = getSelection(); if (s) s.removeAllRanges(); };
  const stop = () => { clearTimeout(T); T = null; if (LIGNE) LIGNE.classList.remove("ep-tenu"); if (!document.querySelector(".ep-menu")) racine.classList.remove("ep-appui"); };
  const debut = (el, x, y) => { stop(); racine.classList.add("ep-appui"); sansBleu(); LIGNE = el; X0 = x; Y0 = y; el.classList.add("ep-tenu");
    T = setTimeout(() => { T = null; el.classList.remove("ep-tenu"); BLOQUE = Date.now(); OUVERT = true; sansBleu(); try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} menu(el); }, 450); };   /* 02/12 (D188) : 0,45 s, comme l'appui long des rendez-vous (gestes-iphone.js) */
  const ligne = t => t && t.closest && t.closest('.vue[data-p="cl"] .cli[data-cli]');
  document.addEventListener("touchstart", e => { OUVERT = false; BLOQUE = 0; const el = ligne(e.target); if (!el || e.touches.length > 1) return; debut(el, e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener("touchmove", e => { if (T && (Math.abs(e.touches[0].clientX - X0) > 8 || Math.abs(e.touches[0].clientY - Y0) > 8)) stop(); }, { passive: true });
  document.addEventListener("touchend", e => { if (T) return stop(); if (!OUVERT) return;
    OUVERT = false; BLOQUE = Date.now(); if (e.cancelable) e.preventDefault(); }, { passive: false });   /* même après 2 secondes, lâcher n'ouvre pas la fiche */
  document.addEventListener("touchcancel", () => { OUVERT = false; stop(); }, { passive: true });
  document.addEventListener("selectstart", e => { if (racine.classList.contains("ep-appui")) e.preventDefault(); });
  document.addEventListener("mousedown", e => { if (e.button) return; const el = ligne(e.target); if (el) debut(el, e.clientX, e.clientY); });
  document.addEventListener("mousemove", e => { if (T && (Math.abs(e.clientX - X0) > 8 || Math.abs(e.clientY - Y0) > 8)) stop(); });
  document.addEventListener("mouseup", () => { if (T) stop(); else if (OUVERT) { OUVERT = false; BLOQUE = Date.now(); } });
  document.addEventListener("contextmenu", e => { if (ligne(e.target) || racine.classList.contains("ep-appui")) e.preventDefault(); });
  /* le doigt qui se lève après l'appui long ne doit pas ouvrir la fiche */
  document.addEventListener("click", e => { if (BLOQUE && Date.now() - BLOQUE < 700 && !(e.target.closest && e.target.closest(".ep-menu"))) { e.stopPropagation(); e.preventDefault(); BLOQUE = 0; } }, true);

  const retire = () => document.querySelectorAll(".ep-voile,.ep-menu").forEach(x => x.remove());
  const ferme = () => { retire(); racine.classList.remove("ep-appui"); };
  function menu(el) { sait(); retire(); const id = el.dataset.cli, c = S.clientes.find(x => x.id === id); if (!c) return; const on = lit().includes(id), r = el.getBoundingClientRect();
    document.body.insertAdjacentHTML("beforeend", `<div class="ep-voile"></div><div class="ep-menu" role="menu"><div class="ep-nom">${esc(nomCli(c) || "Cliente")}</div>
      <button data-ep="pin" data-id="${id}">${PIN}${on ? "Désépingler" : "Épingler en haut"}</button><button data-ep="modif" data-id="${id}">${IC.crayon}Modifier</button><button data-ep="suppr" data-id="${id}" class="rouge">${IC.poubelle}Supprimer</button></div>`);
    const m = document.querySelector(".ep-menu"), h = m.offsetHeight, bas = r.bottom + 8 + h < innerHeight - 90;
    m.style.top = Math.max(60, Math.min(bas ? r.bottom + 8 : r.top - h - 8, innerHeight - h - 90)) + "px"; m.style.left = Math.max(16, Math.min(r.left + 8, innerWidth - m.offsetWidth - 16)) + "px"; if (!bas) m.style.transformOrigin = "bottom left"; }
  document.addEventListener("click", e => { const t = e.target; if (!t.closest) return;
    if (t.closest(".ep-voile")) { e.stopPropagation(); ferme(); return; }
    const b = t.closest("[data-ep]"); if (!b) return; e.stopPropagation(); const id = b.dataset.id, k = b.dataset.ep; ferme();
    if (k === "pin") { const l = lit(), on = l.includes(id); if (!on && l.length >= MAX) return dit(MAX + " épingles au plus : enlèves-en une d’abord"); change(id, !on); rendu(); dit(on ? "Cliente désépinglée" : "Épinglée en haut de ta liste ✓"); }
    else if (k === "modif" || k === "suppr") { feuilleCliente(id); setTimeout(() => { const m = document.querySelector('.fc [data-fi="modifier"]'); if (m) m.click();
      if (k === "suppr") setTimeout(() => { const s = document.querySelector('.fc [data-sup="1"]'); if (s) s.click(); }, 80); }, 60); } }, true);

  /* 3 · 23/12 (tour « plus intuitive », Marie : « ok ») : le geste se montre UNE fois
     Rien n'annonçait l'appui long. La 1re fois qu'elle ouvre Clientèle avec au moins 6 fiches et aucune épinglée : un doigt se pose sur la 1re ligne
     (elle s'enfonce comme sous son doigt) et une bulle dit quoi faire. Même dessin que le geste de pincer du Planning (la-suite.js, D384).
     Au premier toucher, ça s'en va. Plus jamais ensuite, ni si elle a déjà fait l'appui long elle-même. */
  const cleI = () => "loginail-epingle-indice-" + ((S.user && S.user.id) || "x");
  const vuI = () => { try { return !!localStorage.getItem(cleI()); } catch (e) { return true; } };
  function sait() { try { localStorage.setItem(cleI(), "1"); } catch (e) {} }
  const stI = document.createElement("style");
  stI.textContent = `#E .ep-ind{position:absolute;inset:0;z-index:300;pointer-events:none;opacity:0;transition:opacity .25s cubic-bezier(.23,1,.32,1)}
#E .ep-ind.on{opacity:1}
#E .ep-ind b{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(34,53,91,.2);border:2px solid rgba(34,53,91,.5);box-shadow:0 6px 16px -6px rgba(34,53,91,.5);transform:scale(1.16);transition:transform .32s cubic-bezier(.32,.72,0,1)}
#E .ep-ind.appuie b{transform:scale(.86)}
#E .ep-ind p{position:absolute;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 36px);margin:0;padding:12px 18px;border-radius:20px;background:#22355B;color:#fff;font:500 15.5px/1.3 Jost,system-ui,sans-serif;text-align:center;text-wrap:balance;box-shadow:0 14px 34px -14px rgba(20,30,50,.55)}
@media (prefers-reduced-motion:reduce){#E .ep-ind,#E .ep-ind b{transition:none}}`;
  document.head.appendChild(stI);
  let IND = null;
  const finI = () => { if (!IND) return; const i = IND; IND = null; i.t.forEach(clearTimeout); removeEventListener("pointerdown", finI, true); removeEventListener("touchstart", finI, true);
    i.l.classList.remove("ep-tenu"); i.o.classList.remove("on"); setTimeout(() => i.o.remove(), 260); };
  function indice() {
    const EE = document.getElementById("E");
    if (IND || !EE || !S.user || S.onglet !== "cl" || vuI() || lit().length) return;
    if (EE.classList.contains("fe") || document.querySelector(".vis,.ep-menu,.ppg.on,.bvn.on")) return;   /* une fenêtre, le tour ou le mot d'accueil est devant */
    const L = [...EE.querySelectorAll('.vue.on[data-p="cl"] .cli[data-cli]')]; if (L.length < 6) return;
    const l = L[0], R = EE.getBoundingClientRect(), k = EE.offsetWidth ? R.width / EE.offsetWidth : 1, r = l.getBoundingClientRect();
    const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); if (!r.height || !t || !l.contains(t)) return;   /* la 1re ligne est bien à l'écran, rien par-dessus */
    const x = (r.left - R.left + r.width * .5) / k, y = (r.top - R.top + r.height / 2) / k, pt = (r.bottom - R.top) / k + 16;
    const o = document.createElement("div"); o.className = "ep-ind"; o.setAttribute("role", "status");
    o.innerHTML = `<b style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px"></b><p style="top:${pt.toFixed(1)}px">Reste appuyée sur un nom pour l’épingler en haut</p>`;
    EE.appendChild(o); sait();
    IND = { o, l, t: [] }; const tard = (ms, f) => IND.t.push(setTimeout(() => { if (IND && IND.o === o) f(); }, ms));
    requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add("on")));
    const appuie = on => { o.classList.toggle("appuie", on); l.classList.toggle("ep-tenu", on); };
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) tard(4200, finI);
    else { tard(700, () => appuie(true)); tard(1900, () => appuie(false)); tard(2800, () => appuie(true)); tard(4000, () => appuie(false)); tard(5200, finI); }
    addEventListener("pointerdown", finI, true); addEventListener("touchstart", finI, true);   /* au premier toucher, ça s'en va : son geste passe */
  }
  /* elle arrive dans Clientèle : on laisse la page se poser, puis on montre */
  addEventListener("click", e => { const b = e.target.closest && e.target.closest('nav.ong [data-go="cl"]'); if (b) setTimeout(indice, 700); });
})();
