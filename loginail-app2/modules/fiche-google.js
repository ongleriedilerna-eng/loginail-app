/* ===== 22/12 · « MON SITE SUR GOOGLE » (Marie : « je suis d'accord avec tout ce que tu as dit, Go ») =====
   Mon site › sous « Mon adresse web » : une ligne qui aide la pro à mettre l'adresse de son site dans la case « Site Web » de sa fiche Google.
   Seulement quand le site est EN LIGNE (une adresse qui ne marche pas n'a rien à faire sur Google).
   Le bouton copie son adresse puis ouvre Google (business.google.com/locations : sa fiche, avec le crayon). Chercher « mon établissement » n'ouvre PAS la fiche.
   Mots de Google vérifiés le 22/12 : crayon › « Contact » › « Site Web » › « Enregistrer » (support.google.com/business/answer/16749279).
   Jamais de promesse de place sur Google (D7). Gardé dans son compte (user_metadata.ficheGoogle), rien sur le serveur.
   À charger après egal-site-reglages.js. */
(function () {
  if (!document.documentElement.classList.contains("v9") || typeof VUES === "undefined") return;
  const FICHE = "https://business.google.com/locations?hl=fr";
  const CHEV = '<svg class="v9l-chev" width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const LIEU = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
  const CRAYON = '<svg class="fg-cr" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="crayon"><path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19z"/></svg>';
  const st = document.createElement("style"); st.id = "fiche-google";
  st.textContent = `
#E .fg-carte{margin:4px 0 20px;padding:16px;border-radius:22px;background:#fff;color:var(--n9-nuit,#1C2B4B);text-align:left}
#E .fg-carte b{display:block;font:500 18px/1.25 Jost,sans-serif;overflow-wrap:anywhere}
#E .fg-carte small{display:block;margin-top:2px;font:400 15px/1.35 Jost,sans-serif;color:var(--n9-gris,#6E7A8E)}
#E .fg-rang{display:flex;gap:8px;margin-top:14px}
#E .fg-rang span{flex:1 1 0;min-width:0;height:38px;display:grid;place-items:center;border-radius:99px;font:400 15px Jost,sans-serif;background:rgba(31,43,64,.06);color:var(--n9-gris,#6E7A8E)}
#E .fg-rang span.fg-ici{background:var(--n9-nuit,#1C2B4B);color:#fff;font-weight:500}
#E .fg-pas{margin:0;padding:0 4px;list-style:none;text-align:left}
#E .fg-pas li{display:flex;gap:14px;align-items:flex-start;padding:9px 0;font:400 17px/1.4 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
#E .fg-pas i{flex:none;width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--n9-ciel,#DCE8F5);font:500 15px Jost,sans-serif;font-style:normal;margin-top:-1px}
#E .fg-pas b{font-weight:500}
#E .fg-cr{vertical-align:-2px}
#E .fg-note{margin:10px 4px 18px;font:400 15px/1.4 Jost,sans-serif;color:var(--n9-gris,#6E7A8E);text-align:left}
#E .fg-fait{display:block;width:100%;min-height:48px;margin-top:6px;border:0;background:none;font:500 16px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .fg-fait:active{opacity:.55}`;
  document.head.appendChild(st);

  const enLigne = () => !!(S.site && S.site.en_ligne && S.site.slug);
  const cle = () => "loginail-fiche-google-" + ((S.user && S.user.id) || "");
  /* l'adresse mise sur Google : si elle change de nom de site, la ligne redevient « À faire » */
  const note = () => { const m = S.user && S.user.user_metadata && S.user.user_metadata.ficheGoogle; if (typeof m === "string") return m; try { return localStorage.getItem(cle()) || ""; } catch (e) { return ""; } };
  const fait = () => enLigne() && note() === lienDuSite(S.site);
  const ecrit = v => { try { localStorage.setItem(cle(), v); } catch (e) {}
    if (S.user) S.user.user_metadata = Object.assign({}, S.user.user_metadata, { ficheGoogle: v });
    try { if (sb.auth && sb.auth.updateUser) sb.auth.updateUser({ data: { ficheGoogle: v } }).then(r => { if (r && r.error) dit("Pas enregistré, réessaie"); }, () => {}); } catch (e) {} };
  const copie = t => {
    const vieux = () => { const z = document.createElement("textarea"); z.value = t; z.readOnly = true; z.style.cssText = "position:fixed;top:0;left:0;opacity:0"; document.body.appendChild(z); z.select(); z.setSelectionRange(0, t.length); let ok = false; try { ok = document.execCommand("copy"); } catch (e) {} z.remove(); return ok; };
    try { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(() => true, vieux); } catch (e) {}
    return Promise.resolve(vieux()); };

  const si0 = VUES.si;
  VUES.si = () => {
    const h = si0(); if (!enLigne()) return h;
    try {
      const t = document.createElement("template"); t.innerHTML = h;
      const a = t.content.querySelector('.v9l[data-a="site"]'); if (!a) return h;
      a.insertAdjacentHTML("afterend", `<div class="v9l" data-fg="ouvre" role="button"><div class="v9l-ico">${LIEU}</div><div class="v9l-txt"><b>Mon site sur Google</b></div><span class="v9l-val${fait() ? "" : " fort"}">${fait() ? "Fait" : "À faire"}</span>${CHEV}</div>`);
      return t.innerHTML;
    } catch (e) { console.error(e); return h; }
  };

  function fenetre() {
    const b = (typeof brouillon === "function" && brouillon()) || (S.site && S.site.donnees) || {};
    const nom = b.nom || (S.profil && S.profil.nom_salon) || "Ton salon", adr = lienDuSite(S.site).replace(/^https:\/\//, "");
    ouvre(`<h3>Mets ton site sur ta fiche Google</h3><div class="sous">Tes clientes te trouvent sur Google Maps, puis réservent sur ton site.</div>
      <div class="fg-carte" aria-hidden="true"><b>${esc(nom)}</b><small>${esc(adr)}</small><div class="fg-rang"><span>Appeler</span><span>Itinéraire</span><span class="fg-ici">Site Web</span></div></div>
      <ol class="fg-pas"><li><i>1</i><div>À côté de ton salon, touche le crayon ${CRAYON}</div></li>
      <li><i>2</i><div>Touche <b>Contact</b>, puis <b>Site Web</b></div></li>
      <li><i>3</i><div>Colle ton adresse et touche <b>Enregistrer</b></div></li></ol>
      <p class="fg-note">Connecte-toi avec le compte Google de ton salon. Google vérifie avant d’afficher le changement.</p>
      <button class="btn plein" data-fg="google">Copier mon adresse et ouvrir Google</button>
      <button class="fg-fait" data-fg="fait">${fait() ? "Ce n’est plus fait" : "C’est fait"}</button>`);
  }
  document.addEventListener("click", e => {
    const x = e.target.closest && e.target.closest("#E [data-fg]"); if (!x) return;
    e.preventDefault(); e.stopPropagation();
    const k = x.dataset.fg;
    if (k === "ouvre") fenetre();
    else if (k === "google") {
      /* dans l'appli iPhone : la page s'ouvre par-dessus Loginail (window.open n'y marche pas, voir acompte-carte.js) ; ailleurs, un nouvel onglet, pendant le toucher */
      const NAV = window.Capacitor?.isNativePlatform?.() && window.Capacitor?.Plugins?.Browser;
      const c = copie(lienDuSite(S.site));
      if (NAV) c.then(() => NAV.open({ url: FICHE })).catch(() => dit("Google ne s’est pas ouvert. Réessaie."));
      else window.open(FICHE, "_blank", "noopener");
      c.then(ok => dit(ok ? "Adresse copiée ✓" : "Je n’arrive pas à copier l’adresse"));
    }
    else if (k === "fait") { const o = fait(); ecrit(o ? "" : lienDuSite(S.site)); ferme();
      /* seulement le mot à droite : redessiner tout l'écran le faisait remonter de quelques lignes */
      const v = E.querySelector('.vue.on [data-fg="ouvre"] .v9l-val'); if (v) { v.textContent = o ? "À faire" : "Fait"; v.classList.toggle("fort", o); }
      if (!o) dit("C’est noté ✓"); }
  }, true);
})();
