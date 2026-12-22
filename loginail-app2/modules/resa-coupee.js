/* ===== 24/11 (Marie : « quand elles activent pas leur résa en ligne… faut qu'elles puissent dire non et qu'on leur demande : vous voulez être contactée sur quoi ? ») =====
   Avant : couper « Réservation en ligne » mettait sites.en_ligne à faux → le site entier disparaissait (« Site introuvable »).
   Maintenant : le site reste en ligne ; on range dans le site resaCoupee = { on: true, m: ["appel","sms","whatsapp","insta"] }.
   Le site remplace « Réserver » par « Prendre rendez-vous », qui ouvre seulement ce qu'elle a choisi.
   Le serveur refuse toute réservation en ligne tant que c'est coupé (sql/41, resa_coupee_avant).
   ===== 17/12 · D319 (Marie : « on peut faire mieux niveau visuel », puis « Je garde la 2 ») =====
   Maquette qui fait foi : site/idees/contact-resa-1612/resa-coupee-choisie.js (téléphone « 2 » de contact-resa-1612.html).
   Seul le dessin de la fenêtre change (fonctionnement identique) :
   - titre « Comment vont te contacter tes clientes ? » + « Ton site reste en ligne. Choisis ce qui s'affiche dessus. » ;
   - une liste blanche comme les Réglages de l'iPhone : carré de couleur reconnaissable (Appel, SMS, WhatsApp, Instagram) + nom
     + l'interrupteur de l'appli (interrupteur-iphone.js) ; plus aucun numéro écrit ;
   - Instagram (ou le numéro) pas ajouté : ligne grisée « Ajoute-le dans Mon salon », sans interrupteur ;
   - pas d'aperçu ni de bouton « Prendre rendez-vous » dans la fenêtre (Marie : « ça sert à rien »). */
(function () {
  const G = {   /* dessins blancs, posés sur un carré de couleur */
    appel: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M6.7 3.2c.5-.2 1.1 0 1.4.5l1.7 3.1c.3.5.2 1.1-.2 1.5l-1.5 1.3a12 12 0 0 0 6.3 6.3l1.3-1.5c.4-.4 1-.5 1.5-.2l3.1 1.7c.5.3.7.9.5 1.4l-.8 2.1c-.3.8-1.1 1.3-2 1.2C10.6 19.9 4.1 13.4 3.4 6c-.1-.9.4-1.7 1.2-2z"/></svg>',
    sms: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 3.8c4.9 0 8.8 3.3 8.8 7.3s-3.9 7.3-8.8 7.3c-1 0-2-.1-2.9-.4-1.2.9-2.7 1.6-4.6 1.8.8-.9 1.3-1.9 1.5-2.9-1.7-1.4-2.8-3.4-2.8-5.8 0-4 3.9-7.3 8.8-7.3z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none"><path stroke="#fff" stroke-width="1.7" stroke-linejoin="round" d="M4.2 19.8l1.1-3.9a8.2 8.2 0 1 1 3 3z"/><path fill="#fff" d="M9.4 8.5c.3-.5.8-.5 1-.1l.6 1.4-.6.8c.5 1.1 1.4 2 2.5 2.5l.8-.6 1.4.6c.4.2.4.7-.1 1-1.5.9-3.7-.3-5-1.9-1-1.3-1.2-2.8-.6-3.7z"/></svg>',
    insta: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><rect x="4.5" y="4.5" width="15" height="15" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.6" cy="7.4" r=".9" fill="#fff" stroke="none"/></svg>'
  };
  const FOND = { appel: "#34C759", sms: "#34C759", whatsapp: "#25D366", insta: "linear-gradient(45deg,#F9A13A,#E1306C 55%,#8A3AB9)" };
  /* [clé, nom pour la pro, ce que la cliente lit sur le site (pret.html : Appeler / Message / WhatsApp / Instagram)] */
  const MOYENS = [["appel", "Appel", "Appeler"], ["sms", "SMS", "Message"], ["whatsapp", "WhatsApp", "WhatsApp"], ["insta", "Instagram", "Instagram"]];
  const st = document.createElement("style");
  st.textContent = `#E .rc-q{width:26px;height:26px;border-radius:8px;flex:none;display:grid;place-items:center}
#E .rc-q svg{width:17px;height:17px;display:block}
#E .rc-ls{margin-top:14px;background:#fff;border-radius:20px;overflow:hidden}
#E .rc-ls .li{display:flex;align-items:center;gap:12px;padding:11px 14px;min-height:56px;position:relative}
#E .rc-ls .li+.li:before{content:"";position:absolute;top:0;left:56px;right:0;height:1px;background:rgba(28,43,75,.08)}
#E .rc-ls .rc-q{width:30px;height:30px}#E .rc-ls .rc-q svg{width:19px;height:19px}
#E .rc-ls .t{flex:1;min-width:0}#E .rc-ls b{display:block;font-weight:500;font-size:17px}
#E .rc-ls small{display:block;font-size:13px;color:var(--v-doux,#6E7A8E)}
#E .rc-ls .li.vide .rc-q{filter:grayscale(1);opacity:.45}#E .rc-ls .li.vide b{color:var(--v-doux,#6E7A8E);font-weight:400}
#E .rc-ls .li.vide{cursor:pointer}
#E .rc-l[data-rc]{cursor:pointer}
`;
  document.head.appendChild(st);

  const br = () => brouillon() || {};
  const etat = () => { const r = br().resaCoupee || (S.site && S.site.donnees && S.site.donnees.resaCoupee); return r && r.on ? r : null; };
  const coupee = () => !!(S.site && (S.site.en_ligne === false || etat()));
  const coord = () => { const b = br(), tel = b.telephone || (S.profil && S.profil.telephone) || "", ig = String(b.insta || "").trim();
    return { appel: tel, sms: tel, whatsapp: tel, insta: ig ? (ig[0] === "@" ? ig : "@" + ig) : "" }; };
  const resume = r => (r && r.m || []).map(k => (MOYENS.find(x => x[0] === k) || [])[1]).filter(Boolean).join(", ") || "rien de coché";
  window.__resaCoupee = coupee;
  window.__resaCoupeeChoix = () => !!etat();   /* 22/12 : coupée exprès par la pro (pas seulement un site pas en ligne), pour « En prio » (en-prio.js) */

  /* ---------- Réglages : la ligne dit la vérité, et « Comment te contacter » apparaît quand c'est coupé ---------- */

  const re0 = VUES.re;
  VUES.re = () => {
    const h = re0(); if (!S.site) return h;
    const f = document.createElement("div"); f.innerHTML = h;
    const sw = f.querySelector('[data-a="resa-sw"]'), l = sw && sw.closest(".ligne"); if (!l) return h;
    const off = coupee();
    sw.classList.toggle("on", !off);
    const sp = l.querySelector(".t span"); if (sp) sp.textContent = off ? (S.site.en_ligne === false ? "Coupée · ton site est caché : rallume pour le remontrer" : "Coupée · ton site reste visible") : "Tes clientes réservent sur ton site";
    if (off && etat()) l.insertAdjacentHTML("afterend", `<div class="ligne rc-l" data-rc="moyens"><div class="t">Comment te contacter<span>${esc(resume(etat()))}</span></div><span class="fl">›</span></div>`);
    return f.innerHTML;
  };

  /* 17/12 : le crochet ci-dessus vise l'ancien dessin (.ligne). Depuis le dessin v9, « Comment te contacter » n'apparaissait plus nulle part
     quand c'était coupé (on ne pouvait plus changer ses moyens sans tout rallumer). On le pose sous l'interrupteur « Réservation en ligne »,
     dans la même liste, partout où il est (Réglages › Réservation en ligne, Mon site › Mes réservations) ; mes-reservations.js ne plie pas les lignes [data-rc]. */
  const BULLE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4.5c4.4 0 8 2.9 8 6.5s-3.6 6.5-8 6.5c-.9 0-1.8-.1-2.6-.4L5.5 19l1-3.2C5 14.6 4 12.9 4 11c0-3.6 3.6-6.5 8-6.5z"/></svg>';
  const CHEV = '<svg class="v9l-chev" width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const poseV9 = () => {
    const r = etat(), off = coupee();
    E.querySelectorAll('[data-a="resa-sw"]').forEach(sw => {
      const moi = sw.closest(".v9l"); if (!moi || sw.hidden) return;
      const n = moi.nextElementSibling, deja = n && n.matches('[data-rc="moyens"]');
      if (!off || !r) { if (deja) n.remove(); return; }
      const txt = resume(r);
      if (!deja) moi.insertAdjacentHTML("afterend", `<div class="v9l" data-rc="moyens" role="button"><div class="v9l-ico">${BULLE}</div><div class="v9l-txt"><b>Comment te contacter</b><span>${esc(txt)}</span></div>${CHEV}</div>`);
      else { const s = n.querySelector(".v9l-txt span"); if (s && s.textContent !== txt) s.textContent = txt; }   /* seulement si ça change : pas de boucle */
    });
  };
  new MutationObserver(() => { try { poseV9(); } catch (e) { console.warn(e); } }).observe(E, { childList: true, subtree: true });

  /* ---------- la question ---------- */
  let CH = null, AVANT = null;
  const carre = k => `<span class="rc-q" style="background:${FOND[k]}">${G[k]}</span>`;
  function feuille() {
    const c = coord(), on = !coupee();
    ouvre(`<h3>Comment vont te contacter tes clientes ?</h3><div class="sous">Ton site reste en ligne. Choisis ce qui s’affiche dessus.</div>
      <div class="rc-ls">${MOYENS.map(([k, n]) => c[k]
        ? `<div class="li">${carre(k)}<span class="t"><b>${n}</b></span><button class="sw${CH.includes(k) ? " on" : ""}" data-rc="m" data-k="${k}" aria-label="${n}"></button></div>`
        : `<div class="li vide" data-rc="vide">${carre(k)}<span class="t"><b>${n}</b><small>Ajoute-le dans Mon site › Le salon</small></span></div>`).join("")}</div>
      <button class="btn" data-rc="ok" style="margin-top:18px;width:100%"${CH.some(k => c[k]) ? "" : " disabled"}>${on ? "Couper la réservation en ligne" : "Enregistrer"}</button>
      ${on ? '<button class="btn clair" data-a="fermer" style="margin-top:8px;width:100%">Laisser ouverte</button>' : ""}`);
  }
  async function enLigne() {
    if (!S.site || S.site.en_ligne !== false) return true;
    const { data, error } = await sb.from("sites").update({ en_ligne: true }).eq("pro_id", S.user.id).select("slug,en_ligne,maj,donnees").single();
    if (error) { console.error(error); dit("Oups, ça n’a pas marché. Réessaie."); return false; }
    S.site = Object.assign(S.site, data); return true;
  }
  const ecrit = r => { const b = br(); if (r) b.resaCoupee = r; else delete b.resaCoupee; localStorage.setItem("loginail-brouillon", JSON.stringify(b));
    if (S.site) { S.site.donnees = Object.assign({}, S.site.donnees); if (r) S.site.donnees.resaCoupee = r; else delete S.site.donnees.resaCoupee; } };

  /* sur window, avant app2.js : l'interrupteur ne cache plus jamais le site */
  addEventListener("click", async e => {
    const t = e.target; if (!t.closest) return;
    const sw = t.closest('[data-a="resa-sw"]'), a = t.closest("[data-rc]");
    if (!sw && !a) return;
    e.stopPropagation(); e.preventDefault();
    if (sw) {
      if (!S.site) return;
      if (!coupee()) { const c = coord(); CH = (etat() || AVANT || {}).m || ["appel", "insta"].filter(k => c[k]); if (!CH.length) CH = ["appel"]; return feuille(); }
      /* rallumer : le site revient (s'il était caché) et on reprend les réservations */
      sw.disabled = true;
      if (!(await enLigne())) { sw.disabled = false; return; }
      AVANT = etat(); ecrit(null); rendu();
      /* 16/12 : rallumée depuis la fenêtre Réglages › Réservation en ligne : la fenêtre se redessine aussi (avant, son interrupteur restait sur off).
         Le clic arrêté ci-dessus n'arrive pas à v9-ecrans.js : on lui en donne un sur le titre de la fenêtre, qui la remet à jour. */
      const tf = E.querySelector(".fc .v9sh h3"); if (tf) tf.click();
      return dit("Réservation en ligne ouverte ✓");
    }
    const k = a.dataset.rc;
    if (k === "moyens") { CH = (etat() || {}).m || ["appel"]; return feuille(); }
    if (k === "vide") return dit("Ajoute-le dans Mon site › Le salon, puis reviens ici");
    if (k === "m") {   /* sur place : l'interrupteur glisse, rien d'autre ne bouge */
      const m = a.dataset.k; CH = CH.includes(m) ? CH.filter(x => x !== m) : CH.concat(m);
      a.classList.toggle("on", CH.includes(m));
      const c = coord(), ok = E.querySelector('.fc [data-rc="ok"]'), au = CH.some(x => c[x]);
      if (ok) ok.disabled = !au;
      return;
    }
    if (k === "ok") {
      const c = coord(), m = CH.filter(x => c[x]); if (!m.length) return;
      const avant = coupee(); a.disabled = true;
      if (!(await enLigne())) { a.disabled = false; return; }
      ecrit({ on: true, m }); ferme(); rendu();
      return dit(avant ? "C’est enregistré ✓" : "Réservation coupée · ton site reste visible");
    }
  }, true);
})();
