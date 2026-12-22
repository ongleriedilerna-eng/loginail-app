/* ===== 20/12 · « EN PRIO » (D353 ; Marie : « c'est bien l'option 1 », « je préfère les tuiles », « c'est en prio »,
   « quand il y en a plusieurs, tu les mets tous en premier ») =====
   Dans la fenêtre d'une heure libre du Planning (suite.js), la tuile « En prio » (à gauche, pour le pouce) :
   un toucher = cette heure est proposée EN HAUT de sa réservation en ligne, dans la carte « Conseillé par le salon » (site, resa-simu.js) ;
   la tuile devient bleue ; re-toucher = enlevée. Plusieurs heures possibles.
   Gardé sur le serveur : table heures_prio (serveur/sql/81-en-prio.sql), chaque pro ne voit que les siennes.
   Une heure prise ou passée ne s'affiche plus sur le site (il ne garde que les heures encore libres) : rien à effacer ici.
   Démo (?essai-demo) : gardé dans le téléphone. */
(function () {
  const DEMO = () => !!window.SB_DEMO;
  const CLE = "loginail-en-prio-demo";
  const uid = () => (typeof S !== "undefined" && S.user && S.user.id) || "";
  const cle = d => new Date(d).getTime();
  const dateDe = (j, m) => { const d = new Date(j); d.setHours(0, m, 0, 0); return d; };
  const message = t => { if (typeof dit === "function") dit(t); };
  /* 22/12 (Marie : « tu écris visible en premier sur le site […] je mets pas cliente parce que je peux avoir des hommes ») */
  const MOT = "Visible en premier sur ton site";
  /* 22/12 (Marie) : « En prio » ne sert que si on peut réserver sur son site. 3 cas :
     "coupe" = elle a coupé la réservation en ligne exprès → pas d'« En prio », « Bloquer » à la place (suite.js) ;
     "site"  = pas de site, ou pas en ligne (gratuite, ou abonnement fini : le serveur éteint le site) → « En prio » reste, et la toucher explique
               (Marie, 22/12 : « qu'elle puisse avoir le En prio, mais quand on clique dessus, ça met : tu n'as pas de site internet pour mettre ton créneau en avant ») ;
     "oui"   = site en ligne, réservation ouverte */
  const cas = () => { if (typeof S === "undefined") return "site"; if (window.__resaCoupeeChoix && window.__resaCoupeeChoix()) return "coupe"; return S.site && S.site.en_ligne !== false ? "oui" : "site"; };
  /* 22/12 (Marie : « quand elle appuie sur la croix, il faut que ça retourne sur l'écran où elle était […] elle doit recliquer là où elle a cliqué ») :
     l'explication se pose PAR-DESSUS la fenêtre de l'heure libre, sans la remplacer. Croix, toucher à côté ou tirer vers le bas (feuille-tirable.js) :
     l'heure libre est toujours là, telle quelle. Pareil en refermant l'écran Loginail Plus. */
  const st = document.createElement("style");
  st.textContent = `#E .ep2-v{position:absolute;inset:0;z-index:83;background:rgba(20,24,36,.34);opacity:0;transition:opacity .25s}
#E .ep2-v.on{opacity:1}
#E .ep2-f{position:absolute;left:0;right:0;bottom:0;z-index:84;box-sizing:border-box;padding:30px 24px calc(26px + env(safe-area-inset-bottom,0px));border-radius:28px 28px 0 0;transform:translateY(105%);transition:transform .38s cubic-bezier(.2,.9,.25,1);text-align:left;overscroll-behavior:contain;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#E .ep2-f.on{transform:none}
#E .ep2-f::before{content:"";position:absolute;top:10px;left:50%;width:40px;height:4px;margin-left:-20px;border-radius:9px;background:rgba(30,28,27,.18)}
#E .ep2-f h3{margin:0;padding-right:40px;text-wrap:balance;font:700 20px/1.2 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;color:var(--n9-nuit,#1C2B4B);text-align:left}
#E .ep2-f p{margin:14px 0 0;font-size:16px;line-height:1.45;color:var(--v-doux,#6E7A8E)}
#E .ep2-f .ep2-b{display:block;width:100%;height:52px;margin-top:20px;padding:0 16px;border:0;border-radius:99px;background:var(--v-acc,#2F4C7A);color:#fff;font:500 16px Jost,sans-serif;cursor:pointer;transition:transform .1s ease-out;-webkit-tap-highlight-color:transparent}
#E .ep2-f .ep2-b:active{transform:scale(.97)}
#E .ep2-f .ep2-x{position:absolute;top:24px;right:16px;width:36px;height:36px;padding:0;border:0;border-radius:50%;background:#fff;color:var(--n9-nuit,#1C2B4B);display:grid;place-items:center;cursor:pointer;transition:transform .1s ease-out;-webkit-tap-highlight-color:transparent}
#E .ep2-f .ep2-x::after{content:"";position:absolute;inset:-6px}
#E .ep2-f .ep2-x:active{transform:scale(.92)}
@media (prefers-reduced-motion:reduce){#E .ep2-f{transition:opacity .2s;transform:none;opacity:0}#E .ep2-f.on{opacity:1}}`;
  document.head.appendChild(st);
  function explique() {
    const E = document.getElementById("E"); if (!E || E.querySelector(".ep2-f")) return;
    const site = !!S.site, v = document.createElement("div"), f = document.createElement("div"); v.className = "ep2-v"; f.className = "ep2-f";
    f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true"); f.setAttribute("aria-label", site ? "Ton site n’est pas en ligne" : "Tu n’as pas encore de site");
    const sous = E.querySelector(".feuille"); f.style.background = (sous && getComputedStyle(sous).backgroundColor) || "#EEF3F8";   /* la couleur de la fenêtre d'en dessous, quelle que soit la couleur de l'appli */
    f.innerHTML = `<button class="ep2-x" aria-label="Fermer"><svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>` + (site
      ? `<h3>Ton site n’est pas en ligne</h3><p>« En prio » met cette heure en premier sur ton site. Ça marche dès qu’il est en ligne.</p><button class="ep2-b">Mettre mon site en ligne</button>`
      : `<h3>Tu n’as pas encore de site</h3><p>« En prio » met cette heure en premier sur ton site. Il te faut donc un site en ligne.</p><button class="ep2-b">Créer mon site</button>`);
    const enleve = () => { v.remove(); f.remove(); };
    E.append(v, f); requestAnimationFrame(() => requestAnimationFrame(() => { v.classList.add("on"); f.classList.add("on"); }));
    const part = window.__tirable ? window.__tirable(v, f, { enleve }) : enleve;
    v.onclick = () => part(); f.querySelector(".ep2-x").onclick = () => part();
    f.querySelector(".ep2-b").onclick = () => {
      if (!site) { enleve(); ferme(); S.onglet = "si"; return rendu(); }   /* l'onglet Mon site : le défilé des looks (D391) */
      if (window.LP_PRO && !LP_PRO.est()) { LP_PRO.ouvre(); return setTimeout(enleve, 320); }   /* l'écran Loginail Plus arrive dessus ; refermé, l'heure libre est là */
      enleve(); if (typeof feuilleSite === "function") feuilleSite(); };
  }
  let SET = new Set(), QUI = null;

  async function charge() {
    if (DEMO()) { try { SET = new Set((JSON.parse(localStorage.getItem(CLE)) || []).filter(k => k > Date.now())); } catch (e) { SET = new Set(); } QUI = "demo"; return maj(); }
    const qui = uid(); if (!qui || typeof sb === "undefined") return;
    if (QUI !== qui) { QUI = qui; SET = new Set(); }   /* une autre pro s'est connectée sur ce téléphone */
    try {
      const { data, error } = await sb.from("heures_prio").select("debut").gt("debut", new Date().toISOString());
      if (error || QUI !== qui) return;   /* table pas encore là (sql/81 pas lancé) : la tuile reste blanche */
      SET = new Set((data || []).map(r => cle(r.debut))); maj();
    } catch (e) {}
  }
  const gardeDemo = () => { try { localStorage.setItem(CLE, JSON.stringify([...SET])); } catch (e) {} };

  const est = (j, m) => cas() === "oui" && SET.has(cle(dateDe(j, m)));
  const peint = (b, on) => { if (!b) return; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); };
  /* la tuile suit l'heure choisie dans les 4 boutons du quart d'heure */
  function maj() {
    const b = document.querySelector('#E [data-s5p="prio"]'); if (!b || typeof S === "undefined") return;
    const q = document.querySelector('#E .fc [data-s5="quart"].on, #E [data-s5="quart"].on'); if (!q) return;
    peint(b, est(S.jour, +q.dataset.m));
  }

  async function touche(b, d) {
    if (cas() === "site") return explique();
    if (d.getTime() <= Date.now()) return message("Cette heure est déjà passée.");
    const k = cle(d), on = !SET.has(k);
    on ? SET.add(k) : SET.delete(k); peint(b, on);
    try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {}
    if (DEMO()) { gardeDemo(); return message(on ? MOT : "Plus en prio"); }
    b.disabled = true;
    let r;
    try { r = on ? await sb.from("heures_prio").insert({ debut: d.toISOString() }) : await sb.from("heures_prio").delete().eq("debut", d.toISOString()); }
    catch (e) { r = { error: e }; }
    if (b.isConnected) b.disabled = false;
    if (r && r.error && !(on && r.error.code === "23505")) {   /* 23505 = déjà en prio (autre appareil) : c'est bon */
      on ? SET.delete(k) : SET.add(k); peint(b, !on);
      return message(r.error.message === "trop" ? "Tu as déjà beaucoup d’heures en prio. Enlèves-en une." : "Ça ne s’est pas enregistré. Réessaie.");
    }
    message(on ? MOT : "Plus en prio");
  }

  window.EnPrio = { est, touche, charge, cas };
  /* l'heure change dans les 4 boutons du quart d'heure : la tuile suit */
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest('[data-s5="quart"]')) setTimeout(maj, 0); }, true);   /* en capture : le toucher du quart d'heure est arrêté plus loin (suite.js) */
  /* au démarrage (dès que la pro est connectée), et quand l'appli revient devant (heures mises sur un autre appareil) */
  let n = 0; const attend = () => { if (DEMO() || uid()) return charge(); if (++n < 60) setTimeout(attend, 500); };
  attend();
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") charge(); });
})();
