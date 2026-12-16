/* ===== 16/12 (Marie : « quand il n'y a pas d'email dans la fiche […] souhaitez-vous lui envoyer un message […] et ça met un message automatique ») =====
   La pro annule un rendez-vous à venir (« Oui, c'est moi qui annule ») d'une cliente qui n'a PAS d'e-mail mais a un numéro :
   juste après, la bulle du bas demande « Prévenir Jade ? », montre le SMS déjà écrit, et « Envoyer le SMS » ouvre Messages
   avec ce texte (la pro peut encore le changer, puis touche Envoyer). Gratuit : il part de SON téléphone, la cliente peut lui répondre.
   « À sa demande » : la cliente a déjà prévenu le salon, on ne demande rien. Cliente avec e-mail : l'e-mail part comme avant.
   Aux clientes : on les vouvoie (D67). Même geste que « Lui écrire » (reviennent.js, suite.js). */
(function () {
  const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const tel = t => String(t || "").replace(/[^\d+]/g, "");
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const heure = d => d.getHours() + "h" + (d.getMinutes() ? String(d.getMinutes()).padStart(2, "0") : "");
  const rdvDe = id => (S.rdv || []).concat(S.cloche || [], S.tous || []).find(x => x.id === id);
  const cliDe = r => r && r.cliente_id && (S.clientes || []).find(c => c.id === r.cliente_id);

  /* la cliente à prévenir par SMS : rendez-vous à venir, pas d'e-mail, un numéro */
  const aPrevenir = r => { const c = cliDe(r);
    return c && new Date(r.debut) > new Date() && !MAIL.test(String(c.email || "").trim()) && tel(c.telephone).length >= 6 ? c : null; };
  window.__smsAnnulPrevu = r => !!(r && aPrevenir(r));

  const texte = (r, c) => { const d = new Date(r.debut), p = String(c.prenom || "").trim(), salon = String((S.profil && S.profil.nom_salon) || "").trim();
    const j0 = new Date(); j0.setHours(0, 0, 0, 0); const ecart = Math.round((new Date(d).setHours(0, 0, 0, 0) - j0) / 864e5);
    const jour = ecart === 0 ? "d’aujourd’hui" : ecart === 1 ? "de demain" : "du " + d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    return `Bonjour${p ? " " + p : ""}, votre rendez-vous ${jour} à ${heure(d)}${salon ? " chez " + salon : ""} est annulé. Toutes mes excuses ! Répondez à ce message pour en choisir un autre.`; };

  const st = document.createElement("style");
  st.textContent = `#E .bl-q .ps-msg{display:block;margin:14px -2px 0;padding:12px 14px;border-radius:18px;background:rgba(28,43,75,.06);text-align:left;font:400 14.5px/1.4 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}`;
  document.head.appendChild(st);

  const demande = (r, c) => {
    if (!window.__bulle) return;
    const p = String(c.prenom || "").trim();
    __bulle.question({
      titre: `Prévenir ${p ? esc(p) : "ta cliente"}&nbsp;?`,
      texte: `Pas d’e-mail dans sa fiche. Ce SMS s’ouvre dans Messages, tu n’as plus qu’à l’envoyer.<span class="ps-msg">${esc(texte(r, c))}</span>`,
      boutons: `<button type="button" class="bl-bt nuit" data-psms="${esc(r.id)}">Envoyer le SMS</button><button type="button" class="bl-bt non" data-bl="non">Non, merci</button>`
    });
  };

  /* « Oui, c'est moi qui annule » : app2.js annule (et note r.statut = "annule"), la fiche se ferme ; puis la question monte */
  addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('[data-a="statut"][data-s="annule"][data-ok][data-id]'); if (!a || a.dataset.par === "cliente_salon") return;
    const r = rdvDe(a.dataset.id), c = r && aPrevenir(r); if (!c) return;
    const t0 = Date.now();
    const attend = () => { if (r.statut === "annule" && !E.classList.contains("fe") && !(window.__bulle && __bulle.ouverte())) return demande(r, c);
      if (Date.now() - t0 < 4000) setTimeout(attend, 120); };   /* annulation refusée (« Oups ») : rien ne s'ouvre */
    setTimeout(attend, 300);
  }, true);

  /* « Envoyer le SMS » : Messages s'ouvre avec le texte */
  addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-psms]"); if (!b) return; e.stopPropagation(); e.preventDefault();
    const r = rdvDe(b.dataset.psms), c = cliDe(r); if (!r || !c) return __bulle.ferme();
    __bulle.ferme();
    location.href = `sms:${tel(c.telephone)}?&body=${encodeURIComponent(texte(r, c))}`;
  }, true);
})();
