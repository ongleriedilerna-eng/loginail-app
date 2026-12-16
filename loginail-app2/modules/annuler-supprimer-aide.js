/* ===== 07/12 (Marie : « quelle est la différence entre annuler et supprimer ? » puis « vas-y essaie un truc ») =====
   Sous « Annuler son rendez-vous » et « Supprimer le rendez-vous », une petite phrase grise dit ce qui se passe pour la cliente :
   annuler = elle est prévenue (e-mail) et ça reste dans sa fiche ; supprimer = une erreur, elle n'est pas prévenue.
   15/12 nuit (D305) : ces phrases s'affichent sous les lignes de la bulle du bas (bulle-rdv.js, lues par fiche-rdv.js). */
(function () {
  const F = "html.v9 body #E .feuille.eg-rdv.r5";
  const st = document.createElement("style");
  st.textContent = `${F} .petits>.as-2l{flex-direction:column!important;align-items:flex-start!important;justify-content:center!important;padding:10px 16px!important;min-height:60px}
${F} .petits>.as-2l .as-sous{display:block;font:400 13px/1.3 Jost,sans-serif;color:#7A8291;margin-top:2px}
#E .fc .petits>.as-2l{flex-direction:column;align-items:flex-start}
#E .fc .petits>.as-2l .as-sous{display:block;font-size:12px;font-weight:400;color:#7A8291;margin-top:2px;text-decoration:none}`;
  document.head.appendChild(st);
  const phrase = id => {
    const r = (S.rdv || []).concat(S.cloche || [], S.tous || []).find(x => x.id === id); if (!r || !r.cliente_id) return "";
    const c = (S.clientes || []).find(x => x.id === r.cliente_id), mail = c && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((c.email || "").trim());
    if (new Date(r.debut) <= new Date()) return "Il reste dans sa fiche, marqué annulé";
    return mail ? "Un e-mail part pour prévenir" : window.__smsAnnulPrevu && __smsAnnulPrevu(r) ? "Pas d’e-mail : un SMS tout prêt t’est proposé" : "Pas d’e-mail : tu la préviens toi-même";
  };
  const pose = (b, t) => { if (!b || !t || b.querySelector(".as-sous")) return; b.classList.add("as-2l"); b.insertAdjacentHTML("beforeend", `<span class="as-sous">${t}</span>`); };
  new MutationObserver(() => {
    const z = E.querySelector(".fc .petits"); if (!z) return;
    const a = z.querySelector('[data-a="statut"][data-s="annule"]:not([data-ok])');
    if (a) pose(a, phrase(a.dataset.id));
    const s = z.querySelector(".sr-b");
    if (s && a && phrase(a.dataset.id)) pose(s, "Une erreur ? Il s’efface sans prévenir personne");
  }).observe(document.body, { childList: true, subtree: true });
})();
