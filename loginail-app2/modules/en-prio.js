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
  const explique = () => ouvre(S.site
    ? `<h3>Ton site n’est pas en ligne</h3><div class="sous">« En prio » met cette heure en premier sur ton site. Ça marche dès qu’il est en ligne.</div><button class="btn" data-pro-ligne style="margin-top:18px">Mettre mon site en ligne</button>`
    : `<h3>Tu n’as pas encore de site</h3><div class="sous">« En prio » met cette heure en premier sur ton site. Il te faut donc un site en ligne.</div><button class="btn" data-prio-site style="margin-top:18px">Créer mon site</button>`);
  /* « Créer mon site » : l'onglet Mon site (le défilé des looks, D391) */
  document.addEventListener("click", e => { if (!(e.target.closest && e.target.closest("[data-prio-site]"))) return; e.preventDefault(); e.stopPropagation(); ferme(); S.onglet = "si"; rendu(); }, true);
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
