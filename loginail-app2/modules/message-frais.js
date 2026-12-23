/* ===== 16/12 (D313, Marie : « le message automatique, il est super […] je veux pouvoir modifier le message […] imagine la personne, je la tutoie ») =====
   Annulation tardive « à sa demande » → « Oui, 25 € de frais » (frais-annul.js) → la bulle du bas « Prévenir Léa ? » montre le message déjà écrit,
   que la pro peut changer en le touchant. « Envoyer par SMS » ouvre Messages, « Envoyer par e-mail » ouvre son appli de mail ; sans numéro ni e-mail,
   « Copier le message » (à coller sur Instagram). Rien ne part tout seul : c'est toujours la pro qui touche Envoyer (comme prevenir-sms.js).
   Son message de base est dans Réglages › Annulation (legal.js) : « Vous » ou « Tu », texte libre ; {prénom}, {jour et heure}, {frais}, {délai}, {salon}
   23/12 (tour « plus intuitive ») : les mots s'écrivent entre accolades, {prénom}, comme dans les autres messages de l'appli ; les crochets d'un message déjà écrit marchent toujours.
   se remplissent seuls. Aux clientes : « vous » par défaut (D67).
   Le lien de paiement : c'est la pro qui colle le sien dans son message (PayPal, Wero…), Loginail n'en crée pas (Marie, 16/12). */
(function () {
  const BASE = {
    Vous: "Bonjour {prénom}, votre rendez-vous {jour et heure} chez {salon} est bien annulé. Comme indiqué à la réservation, une annulation moins de {délai} avant entraîne {frais} de frais, à régler lors de votre prochain rendez-vous. Merci de votre compréhension.",
    Tu: "Coucou {prénom}, ton rendez-vous {jour et heure} chez {salon} est bien annulé. Comme je te l’avais dit, une annulation moins de {délai} avant, c’est {frais} de frais, à régler à ton prochain rendez-vous. Merci !"
  };
  window.__msgFraisBase = BASE;
  /* 16/12 (D316) : acompte payé puis annulation trop tard : pas de frais en plus, « votre acompte est conservé » (Réglages › Acompte et annulation) */
  const BASE_AC = {
    Vous: "Bonjour {prénom}, votre rendez-vous {jour et heure} chez {salon} est bien annulé. Comme indiqué à la réservation, une annulation moins de {délai} avant ne permet pas de récupérer l’acompte : votre acompte de {acompte} est conservé. Merci de votre compréhension.",
    Tu: "Coucou {prénom}, ton rendez-vous {jour et heure} chez {salon} est bien annulé. Comme je te l’avais dit, une annulation moins de {délai} avant, l’acompte n’est pas rendu : je garde ton acompte de {acompte}. Merci !"
  };
  window.__msgAcompteBase = BASE_AC;
  const MAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const tel = t => String(t || "").replace(/[^\d+]/g, "");
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const heure = d => d.getHours() + "h" + (d.getMinutes() ? String(d.getMinutes()).padStart(2, "0") : "");
  const regles = () => Object.assign({}, ((typeof brouillon === "function" && brouillon()) || {}).regles || (S.site && S.site.donnees && S.site.donnees.regles) || {});

  /* le texte de base de la pro (ou celui de Loginail), rempli pour cette cliente */
  const texte = (r, c, f) => {
    const R = regles(), tu = R.tutoie === "Tu" ? "Tu" : "Vous", ac = +f.ac > 0 && !(+f.m > 0);
    /* acompte gardé, rien en plus : le message « acompte conservé » ; acompte gardé + une différence : le message des frais + une phrase sur l'acompte */
    let t = ac ? (String(R.msgAcompte || "").trim() || BASE_AC[tu]) : (String(R.msgAnnul || "").trim() || BASE[tu]);
    if (+f.ac > 0 && !ac && !/[\[{]acompte[\]}]/.test(t)) t += tu === "Tu" ? " Je garde aussi ton acompte de {acompte}." : " Votre acompte de {acompte} est aussi conservé.";
    const d = new Date(r.debut), p = String(c.prenom || "").trim(), salon = String((S.profil && S.profil.nom_salon) || "").trim();
    const j0 = new Date(); j0.setHours(0, 0, 0, 0); const ec = Math.round((new Date(d).setHours(0, 0, 0, 0) - j0) / 864e5);
    const jour = (ec === 0 ? "d’aujourd’hui" : ec === 1 ? "de demain" : "du " + d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })) + " à " + heure(d);
    return t.replace(/\s*[\[{]prénom[\]}]/g, p ? " " + p : "").replace(/^\s+/, "")
      .replace(/\s*chez [\[{]salon[\]}]/g, salon ? " chez " + salon : "").replace(/[\[{]salon[\]}]/g, salon)
      .replace(/[\[{]jour et heure[\]}]/g, jour).replace(/[\[{]frais[\]}]/g, f.eu || "").replace(/[\[{]acompte[\]}]/g, f.acEu || "").replace(/[\[{]délai[\]}]/g, f.delai);
  };

  const st = document.createElement("style");
  st.textContent = `#E .bl-q .mf-msg{display:block;width:100%;height:172px;margin:14px 0 0;padding:12px 14px;border:1.5px solid transparent;border-radius:18px;background:rgba(28,43,75,.06);
  font:400 16px/1.4 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);text-align:left;resize:none;outline:none;-webkit-appearance:none;transition:border-color .15s ease-out,background .15s ease-out}
#E .bl-q .mf-msg:focus{border-color:var(--n9-nuit,#1C2B4B);background:#fff}
#E .bl-q .mf-aide{display:block;margin:6px 4px 0;font:400 12.5px/1.3 Jost,sans-serif;color:#6B778C;text-align:left}
#E .bl-bt.mf-clair{background:#fff;box-shadow:inset 0 0 0 1.5px var(--n9-nuit,#1C2B4B)}
#E .bl-bt.mf-non{min-height:44px;background:none;color:#6B778C;font-weight:500;font-size:15.5px}`;
  document.head.appendChild(st);

  let EN = null;   /* la cliente et le rendez-vous de la bulle ouverte */
  const demande = (r, c, f) => {
    const p = String(c.prenom || "").trim(), t = tel(c.telephone), m = String(c.email || "").trim();
    const a = t.length >= 6, b = MAIL.test(m);
    EN = { r, c, t, m };
    __bulle.question({
      titre: `Prévenir ${p ? esc(p) : "ta cliente"}&nbsp;?`,
      texte: `<textarea class="mf-msg" data-mf-txt aria-label="Le message">${esc(texte(r, c, f))}</textarea><span class="mf-aide">Touche le texte pour le changer</span>`,
      boutons: (a ? `<button type="button" class="bl-bt nuit" data-mf="sms">Envoyer par SMS</button>` : "")
        + (b ? `<button type="button" class="bl-bt ${a ? "mf-clair" : "nuit"}" data-mf="mail">Envoyer par e-mail</button>` : "")
        + (!a && !b ? `<button type="button" class="bl-bt nuit" data-mf="copie">Copier le message</button>` : "")
        + `<button type="button" class="bl-bt mf-non" data-bl="non">Non, merci</button>`
    });
  };

  /* appelé par frais-annul.js après « Oui, 25 € de frais » : on attend que la fiche soit fermée et la bulle libre */
  window.__messageFrais = (r, c, f) => {
    if (!window.__bulle || !c) return;
    const t0 = Date.now();
    const attend = () => { if (!E.classList.contains("fe") && !__bulle.ouverte()) return demande(r, c, f);
      if (Date.now() - t0 < 4000) setTimeout(attend, 120); };
    setTimeout(attend, 450);
  };

  addEventListener("click", async e => {
    const b = e.target.closest && e.target.closest("[data-mf]"); if (!b) return; e.stopPropagation(); e.preventDefault();
    const z = b.closest(".bl-q"), ta = z && z.querySelector("[data-mf-txt]"), msg = ta ? ta.value.trim() : "", x = EN;
    if (!x || !msg) return __bulle.ferme();
    if (b.dataset.mf === "copie") {
      try { await navigator.clipboard.writeText(msg); __bulle.ferme(); dit("Message copié ✓ Colle-le où tu lui écris"); }
      catch (er) { ta.focus(); ta.select(); dit("Appuie longtemps sur le texte, puis Copier"); }
      return;
    }
    __bulle.ferme();
    location.href = b.dataset.mf === "sms" ? `sms:${x.t}?&body=${encodeURIComponent(msg)}`
      : `mailto:${encodeURIComponent(x.m)}?subject=${encodeURIComponent("Annulation de votre rendez-vous")}&body=${encodeURIComponent(msg)}`;
  }, true);
})();
