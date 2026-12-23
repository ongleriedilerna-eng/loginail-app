/* Loginail · 04/12 (corrections « Réparer d'abord », zone Clientes) : les défauts de l'audit v10 (docs/preuves/v10-audit-0412/clientes.md).
   Chargé en dernier (après v9-clientes.js). Chaque bloc dit le numéro du défaut qu'il répare. On ne redessine rien : on garde le look v9. */
(() => {
  if (typeof E === "undefined" || !E) return;
  const st = document.createElement("style");
  st.textContent = `
/* C-01 : le bouton de tri est passé en « position:static » (v9-clientes.js) : sa zone invisible pour le doigt (::before, ronds-taille.js)
   couvrait alors TOUTE la ligne de recherche. On le remet en « relative » : la zone reste autour du rond (40 + 2 × 5 = 50 px). */
html.v9 body #E .vue[data-p="cl"] .v-cherche [data-a="tri-menu"]{position:relative!important}
/* C-02 : la règle v9 « .fi-lg{display:flex!important} » écrasait « .fi-cache » : les 4 questions « cachées » étaient déjà là */
html.v9 #E .fc.v9-notes .fi-carte>.fi-lg.fi-cache{display:none!important}
html.v9 #E .fc.v9-notes .fi-carte>.fi-lg.fx-montre{animation:fxMontre .24s cubic-bezier(.2,.8,.2,1) both}
@keyframes fxMontre{from{opacity:0;transform:translateY(-4px)}}
@media (prefers-reduced-motion:reduce){html.v9 #E .fc.v9-notes .fi-carte>.fi-lg.fx-montre{animation:none}}
/* C-19 : en petit écran, le gros bouton collé en bas (« Ajouter » / « Enregistrer ») laissait voir le formulaire sous lui : un fond plein jusqu'en bas */
#E .fc [data-a="cli-ok"]{box-shadow:0 0 0 10px var(--v-c),0 -10px 12px 4px var(--v-c),0 44px 0 14px var(--v-c)!important}
/* C-10 : le petit message sous la case qui ne va pas */
#E .fc .fx-err{display:block;margin:4px 0 0;color:#B3261E;font:400 13px/1.35 Jost,sans-serif;text-transform:none;letter-spacing:0;text-align:left}
html.v9 #E .fc.v9-mod .v9m-l:has(.fx-err){flex-wrap:wrap!important;row-gap:0}
html.v9 #E .fc.v9-mod .v9m-l .fx-err{flex:0 0 calc(100% - 116px);min-width:0;margin:-8px 0 12px 116px}
/* C-11 : « Zoé Roussel existe déjà » */
#E .fc .fx-dbl{margin:14px 0 0;padding:14px 16px;border-radius:16px;background:#fff;box-shadow:0 0 0 1px rgba(28,43,75,.12);text-align:left;animation:fxMontre .2s ease both}
#E .fc .fx-dbl b{display:block;font:600 16px Jost,sans-serif;color:var(--n9-nuit,#1C2B4B)}
#E .fc .fx-dbl p{margin:4px 0 12px;font-size:14px;color:var(--n9-gris,#5F6B80)}
#E .fc .fx-dbl div{display:flex;gap:8px}
#E .fc .fx-dbl button{flex:1;min-height:44px;padding:4px 10px;border-radius:22px;border:1px solid rgba(28,43,75,.15);background:#fff;color:var(--n9-nuit,#1C2B4B);font:500 14.5px/1.2 Jost,sans-serif;cursor:pointer}
#E .fc .fx-dbl button.fx-p{background:var(--n9-nuit,#1C2B4B);border-color:transparent;color:#fff}
/* C-06 : « Elle a dit non » : je la garde ou je l'enlève ? */
#E .fc .fx-non h3{font:700 22px LoginailTitre,Jost,sans-serif;margin:4px 34px 6px 0;line-height:1.15;text-align:left}
#E .fc .fx-non p{color:var(--n9-gris,#5F6B80);margin:0 0 18px;font-size:15px;text-align:left}
#E .fc .fx-non button{display:flex;align-items:center;justify-content:center;width:100%;height:52px;margin:0 0 10px;border-radius:26px;border:1px solid rgba(28,43,75,.15);background:#fff;color:var(--n9-nuit,#1C2B4B);font:600 16px Jost,sans-serif;cursor:pointer}
#E .fc .fx-non button.fx-p{background:var(--n9-nuit,#1C2B4B);border-color:transparent;color:#fff}
`;
  document.head.appendChild(st);

  const plat = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();
  const fc0 = () => E.querySelector(".feuille .fc");

  /* ---------- C-10 : le numéro remis en forme (comme l'import : « 06 12 34 56 78 »), l'e-mail et l'anniversaire vérifiés ---------- */
  const numero = v => {
    const brut = String(v || "").trim(); if (!brut) return "";
    let d = brut.replace(/\(0\)/g, "").replace(/\D/g, "").replace(/^00/, "");
    if (/^330\d{9}$/.test(d)) d = d.slice(2);
    else if (/^33[1-9]\d{8}$/.test(d) || /^(262|590|594|596)[1-9]\d{8}$/.test(d)) d = "0" + d.slice(-9);
    else if (/^[67]\d{8}$/.test(d) && !/^\+/.test(brut)) d = "0" + d;
    if (/[a-z]/i.test(brut)) return null;   /* « abc », « 06 12 ab » : pas un numéro */
    if (/^0[1-9]\d{8}$/.test(d)) return d.replace(/(\d\d)(?=\d)/g, "$1 ");
    return /^(\+|00)/.test(brut) && d.length >= 8 && d.length <= 15 ? "+" + d : null;
  };
  const chiffres = t => { const n = numero(t); return n ? n.replace(/\D/g, "") : ""; };
  const erreur = (i, txt) => { const l = i.closest("label") || i.parentElement; const s = document.createElement("small"); s.className = "fx-err"; s.textContent = txt; l.appendChild(s); };
  document.addEventListener("input", e => { const l = e.target.closest && e.target.closest("label"); const s = l && l.querySelector(".fx-err"); if (s) s.remove(); }, true);
  let FORCE = false;   /* « Ajouter quand même » (C-11) */
  const verifie = (a, ev) => {
    const f = fc0(); if (!f) return;
    f.querySelectorAll(".fx-err").forEach(x => x.remove());
    const t = f.querySelector("#c-t"), m = f.querySelector("#c-e"), an = f.querySelector("#c-a");
    let pb = null;
    if (t && t.value.trim()) { const n = numero(t.value); if (n === null) { erreur(t, "Ce n’est pas un numéro de téléphone (par exemple 06 12 34 56 78)"); pb = pb || t; } else if (n !== t.value) t.value = n; }
    if (m && m.value.trim()) { m.value = m.value.trim(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.value)) { erreur(m, "Ce n’est pas une adresse e-mail (par exemple emma@gmail.com)"); pb = pb || m; } }
    if (an && an.value) { const d = new Date(an.value + "T12:00:00"), auj = new Date(); if (isNaN(d) || d > auj || d.getFullYear() < 1900) { erreur(an, isNaN(d) ? "Vérifie la date : jour, mois, année (par exemple 05 02 1995)" : d > auj ? "Cette date est dans le futur" : "Vérifie l’année"); pb = pb || an; } }
    if (pb) { ev.preventDefault(); ev.stopImmediatePropagation(); dit("Vérifie la case en rouge"); try { pb.focus({ preventScroll: true }); } catch (x) {} pb.scrollIntoView({ block: "center", behavior: "smooth" }); return true; }
    /* ---------- C-11 : même prénom + nom, ou même numéro : « Zoé Roussel existe déjà » (seulement pour une NOUVELLE cliente) ---------- */
    if (a.dataset.id || FORCE) { FORCE = false; return false; }
    const p = f.querySelector("#c-p"), n = f.querySelector("#c-n"), nom = plat([p && p.value, n && n.value].filter(Boolean).join(" ")), tel = t ? chiffres(t.value) : "";
    const meme = (S.clientes || []).find(c => (nom && plat(nomCli(c)) === nom) || (tel && chiffres(c.telephone) === tel));
    if (!meme) return false;
    ev.preventDefault(); ev.stopImmediatePropagation();
    const parTel = tel && chiffres(meme.telephone) === tel && !(nom && plat(nomCli(meme)) === nom);
    f.querySelectorAll(".fx-dbl").forEach(x => x.remove());
    a.insertAdjacentHTML("beforebegin", `<div class="fx-dbl" role="alert"><b>${esc(nomCli(meme))} existe déjà</b><p>${parTel ? "Même numéro." : "Tu as déjà une fiche avec ce prénom et ce nom."}</p><div><button type="button" data-fx-dbl="voir" data-id="${esc(meme.id)}">Voir sa fiche</button><button type="button" class="fx-p" data-fx-dbl="ajout">Ajouter quand même</button></div></div>`);
    const z = f.querySelector(".fx-dbl"); if (z) z.scrollIntoView({ block: "center", behavior: "smooth" });
    return true;
  };
  /* en capture, sur la fenêtre : avant le clic de app2.js (« cli-ok ») ; une case qui ne va pas = on n'enregistre pas */
  addEventListener("click", e => {
    const t = e.target; if (!t || !t.closest) return;
    const a = t.closest('.fc [data-a="cli-ok"]'); if (a && E.contains(a)) { verifie(a, e); return; }
    const d = t.closest("[data-fx-dbl]"); if (d) { e.preventDefault(); e.stopPropagation();
      if (d.dataset.fxDbl === "voir") return feuilleCliente(d.dataset.id);
      const ok = fc0() && fc0().querySelector('[data-a="cli-ok"]'); d.closest(".fx-dbl").remove(); if (ok) { FORCE = true; ok.click(); } }
  }, true);

  /* ---------- Les fenêtres de la fiche (une seule passe par image) ---------- */
  const MOIS_L = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], JL = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
  /* l'adresse du salon (même « cachée » sur le site : Mon site › « la cliente la reçoit par SMS après sa réservation ») */
  const adresse = () => { const d = (S.site && S.site.donnees) || {};
    const v = [d.rue, [d.cp, d.ville].filter(Boolean).join(" ")].filter(x => String(x || "").trim()).join(", "); return v || [S.profil && S.profil.adresse, S.profil && S.profil.ville].filter(Boolean).join(", "); };
  const heureFr = x => x.getHours() + " h" + (x.getMinutes() ? " " + String(x.getMinutes()).padStart(2, "0") : "");
  /* C-09 : le message (au « vous », D67), le même que fiche-plusieurs.js + l'adresse du salon */
  const messageRdv = (c, debuts) => {
    const an = new Date().getFullYear(), prenom = String(c.prenom || "").trim(), salon = String((S.profil && S.profil.nom_salon) || "").trim(), ad = adresse();
    const ligne = s => { const x = new Date(s); return `${JL[(x.getDay() + 6) % 7]} ${x.getDate() === 1 ? "1er" : x.getDate()} ${MOIS_L[x.getMonth()]}${x.getFullYear() !== an ? " " + x.getFullYear() : ""} à ${heureFr(x)}`; };
    const bonjour = prenom && prenom[0] !== "@" ? `Bonjour ${prenom},` : "Bonjour,", chez = salon ? " chez " + salon : "";
    const corps = debuts.length === 1 ? `${bonjour} votre prochain rendez-vous${chez} : ${ligne(debuts[0])}.` : `${bonjour} voici vos prochains rendez-vous${chez} :\n${debuts.map(s => "• " + ligne(s)).join("\n")}`;
    return corps + (ad ? `\nAdresse : ${ad}.` : "") + "\nÀ bientôt !";
  };
  window.__messageRdv = messageRdv;   /* aussi utilisé par « C'est fini » (suite.js) : le même message, au « vous » */
  window.__fxOuvreLien = u => { location.href = u; };   /* (les essais la remplacent pour voir le lien sans quitter l'appli) */
  const passe = () => {
    const fc = fc0(); if (!fc || !E.classList.contains("fe")) return;
    /* C-04 : « Nouvelle cliente » (et pas « Modifier sa fiche ») quand on AJOUTE */
    const ok = fc.querySelector(':scope [data-a="cli-ok"]'), h = fc.querySelector(":scope>h3");
    if (ok && h && fc.querySelector("#c-p")) {
      if (!ok.dataset.id && h.textContent !== "Nouvelle fiche") h.textContent = "Nouvelle fiche";
      /* C-24 : la croix de « Modifier » revient à sa fiche (repère lu par fermeOuRetour, app2.js) ; 20/12 : sauf ouverte par « Ajouter » le numéro depuis l'Accueil (fiche.js) */
      if (ok.dataset.id && !fc.querySelector("[data-retour]") && !(window.__numDirect && window.__numDirect() === ok.dataset.id)) fc.insertAdjacentHTML("beforeend", `<i data-retour="cli:${esc(ok.dataset.id)}" hidden></i>`);
    }
    /* C-24 : « Prendre un rendez-vous » depuis la fiche : la croix revient à sa fiche */
    if (POUR && fc.querySelector(".md-pour") && !fc.querySelector("[data-retour]")) fc.insertAdjacentHTML("beforeend", `<i data-retour="cli:${esc(POUR)}" hidden></i>`);
    if (!fc.querySelector(".fi-haut")) return;
    /* C-20 : le titre de la fiche d'une cliente qui n'a que son Instagram : « @manon.nails_13 », sans parenthèses (fiche.js, titreNom) */
    const tn = fc.querySelector(".fi-nom"); if (tn) tn.childNodes.forEach(n => { if (n.nodeType === 3 && /^\(@[^)]*\)$/.test(n.textContent.trim())) n.textContent = n.textContent.trim().slice(1, -1); });
    const id = window.__ficheId && window.__ficheId(), c = id && (S.clientes || []).find(x => x.id === id);
    /* C-08 : « Ses poses » : v9-ecrans.js avait remplacé le compteur (.nb) par un texte fixe ; suite.js ne le retrouvait plus.
       On redonne la marque « nb » au petit texte : suite.js le remet à jour à chaque ajout et chaque suppression. */
    const sm = fc.querySelector(".ph-bloc .v9-ph-t>small:not(.nb)"); if (sm) sm.classList.add("nb");
    const nb = fc.querySelector(".ph-bloc .v9-ph-t>small.nb"); if (nb && /aucune/i.test(nb.textContent)) nb.textContent = "";
    /* C-09 : « Lui envoyer son rendez-vous » ouvre vraiment le SMS déjà écrit (avec l'adresse) ; sans numéro, on copie le message */
    const env = fc.querySelector(".fp-env[data-fp-env]");
    if (env && c && env.dataset.v9m) { env.removeAttribute("data-fp-env"); env.dataset.fxEnv = c.id;
      const n = fc.querySelectorAll(".fp-sem[data-fp-sem]").length, quoi = n > 1 ? "ses rendez-vous" : "son rendez-vous";
      const sp = env.querySelector(":scope>span:last-child");
      if (sp) sp.innerHTML = c.telephone ? `Lui envoyer ${quoi}`   /* 09/12 (Marie) : plus de « Par SMS, avec l’adresse du salon » */ : `Copier ${quoi}<small>Pour le coller dans Instagram ou WhatsApp</small>`; }
    /* C-03 : un seul ordre, toujours le même : fidélité (titre + carte), chiffres, poses, puis « Ses visites » et « Ce que je sais » */
    if (!fc.classList.contains("v9-notes")) {
      const kids = [...fc.children], k = re => kids.find(x => x.classList.contains("fi-k") && re.test(x.textContent));
      const vis = k(/historique|ses visites/i); if (!vis) return;
      const B = [k(/fidélité/i), ...fc.querySelectorAll(":scope>.cf, :scope>.cf-env, :scope>.v9-fid, :scope>.fi-t3:not(.v9-ancre), :scope>.an-ok, :scope>.an-ko, :scope>.ph-bloc, :scope>.ph-carte")]
        .filter(Boolean);
      const rang = x => ["fi-k", "cf", "cf-env", "v9-fid", "fi-t3", "an-ok", "an-ko", "ph-bloc", "ph-carte"].findIndex(c => x.classList.contains(c));
      B.sort((x, y) => rang(x) - rang(y));
      let bon = true; for (let i = 0; i < B.length; i++) if (B[i].nextElementSibling !== (B[i + 1] || vis)) { bon = false; break; }
      if (!bon) B.forEach(x => vis.before(x));
    }
  };
  /* ---------- La liste des clientes ---------- */
  const MOISC_L = MOIS_L;
  const liste = () => {
    const v = E.querySelector('.vue.on[data-p="cl"]');
    if (v) {
      /* C-18 : en petit écran, « Rechercher une c… » coupé → « Rechercher » ; « … prochain rendez-vous le 8 déc. » coupé → la date d'abord */
      const i = v.querySelector("#cherche"), az = S.tri === "az", ph = innerWidth < 360 ? (az ? "Rechercher" : "Nom") : az ? "Rechercher un nom" : "Rechercher";   /* 23/12 : le mot du tri prend de la place */ if (i && i.placeholder !== ph) i.placeholder = ph;
      v.querySelectorAll(".cli[data-cli] .t>span").forEach(sp => { const m = /^(\d+ visites?) · prochain rendez-vous le (.+)$/.exec(sp.textContent); if (m) sp.textContent = `Rendez-vous le ${m[2]}, ${m[1]}`;
        else if (/^Prochain rendez-vous le /.test(sp.textContent)) sp.textContent = sp.textContent.replace(/^Prochain rendez-vous le /, "Rendez-vous le "); });
      /* C-20 : une cliente qui n'a que son Instagram : « @manon.nails_13 », sans parenthèses */
      v.querySelectorAll(".cli[data-cli] .t>b").forEach(b => { const ig = b.querySelector(".v-ig"); if (ig && b.childNodes.length === 1 && /^\(@.*\)$/.test(ig.textContent)) ig.textContent = ig.textContent.slice(1, -1); });
      /* C-14 : dans le tri « Anniversaire ce mois », sa date (et « Aujourd'hui ») au lieu de « A réservé en ligne » */
      if (S.tri === "anniv") { const auj = new Date();
        v.querySelectorAll(".cli[data-cli]").forEach(r => { const c = (S.clientes || []).find(x => x.id === r.dataset.cli), sp = r.querySelector(".t>span"); if (!c || !sp || !c.anniversaire) return;
          const d = new Date(String(c.anniversaire).slice(0, 10) + "T12:00"); if (isNaN(d)) return;
          const t = d.getDate() === auj.getDate() && d.getMonth() === auj.getMonth() ? "Anniversaire aujourd’hui" : `Anniversaire le ${d.getDate() === 1 ? "1er" : d.getDate()} ${MOISC_L[d.getMonth()]}`;
          if (sp.textContent !== t) sp.textContent = t; }); }
    }
    /* C-27 : la phrase sous « En attente d’une place » est enlevée (Marie, 11/12 : « ça sert pas ») */
  };
  /* ---------- C-25 : « Payé » d'une dette : « Annuler » pendant 5 secondes (un doigt qui glisse = plus de dette oubliée) ---------- */
  const st2 = document.createElement("style");
  st2.textContent = `#E .fx-annul{position:absolute;left:16px;right:16px;bottom:calc(env(safe-area-inset-bottom,0px) + 24px);z-index:95;display:flex;align-items:center;gap:10px;padding:8px 8px 8px 18px;border-radius:26px;background:var(--n9-nuit,#1C2B4B);color:#fff;font:400 15px Jost,sans-serif;box-shadow:0 10px 30px -10px rgba(0,0,0,.45);animation:fxMontre .2s ease both}
#E .fx-annul span{flex:1;min-width:0}
#E .fx-annul button{flex:none;min-height:44px;padding:0 16px;border:0;border-radius:22px;background:rgba(255,255,255,.16);color:#fff;font:600 15px Jost,sans-serif;cursor:pointer}`;
  document.head.appendChild(st2);
  addEventListener("click", e => {
    const a = e.target.closest && e.target.closest('[data-dt="paye"]'); if (!a || !window.__notes) return;
    const c = (S.clientes || []).find(x => x.id === a.dataset.c); if (!c) return; const i = +a.dataset.i, l0 = window.__notes.lit(c).d || [], x = l0[i]; if (!x) return;
    /* 23/12 (tour complet, G4) : avec la caisse, « Payé » ouvre « Payé comment ? » et écrit un ticket (dettes.js). Pas de barre « Annuler » :
       elle remettrait la dette alors que le ticket reste dans la caisse. */
    try { if (window.__sommePayeeParLaCaisse && window.__sommePayeeParLaCaisse(c)) return; } catch (x0) {}
    const garde = JSON.parse(JSON.stringify(x)), n0 = l0.length, t0 = Date.now();
    const att = setInterval(() => { const n = (window.__notes.lit(c).d || []).length; if (n >= n0 && Date.now() - t0 < 4000) return; clearInterval(att); if (n >= n0) return;
      E.querySelectorAll(".fx-annul").forEach(z => z.remove()); const t = E.querySelector(".toast"); if (t) t.classList.remove("on");
      const z = document.createElement("div"); z.className = "fx-annul"; z.setAttribute("role", "status");
      z.innerHTML = `<span>${esc(c.prenom || nomCli(c))} t’a payé ${esc(euros(+String(garde.m).replace(",", ".")))} ✓</span><button type="button">Annuler</button>`; E.appendChild(z);
      const fin = setTimeout(() => z.remove(), 5000);
      z.querySelector("button").onclick = async ev => { ev.stopPropagation(); clearTimeout(fin); z.remove();
        try { const o = window.__notes.lit(c); o.d = o.d || []; o.d.splice(Math.min(i, o.d.length), 0, garde); await window.__notes.ecrit(c.id, o); window.__notes.montre(); rendu(); dit("Annulé : la dette est revenue"); }
        catch (x2) { dit("Pas de connexion : réessaie"); } }; }, 150);
  }, true);

  /* ---------- C-28 : « Mes notes libres » s'enregistrent toutes seules 1 seconde après la dernière lettre (avant : seulement en quittant la case) ---------- */
  let tLibre = 0;
  document.addEventListener("input", e => { const t = e.target; if (t.id !== "fi-libre" || !window.__notes || !window.__ficheId) return; clearTimeout(tLibre);
    const id = window.__ficheId(); tLibre = setTimeout(() => { const c = (S.clientes || []).find(x => x.id === id); if (!c || !t.isConnected) return;
      const o = window.__notes.lit(c), v = t.value.trim(); if (v !== o.t) { o.t = v; window.__notes.ecrit(id, o); } }, 1000); }, true);

  /* ---------- C-26 : « Supprimer Inès ? » dit aussi l'argent qu'elle doit encore (il part avec sa fiche) ---------- */
  new MutationObserver(() => { const f = document.querySelector(".sup-fond[data-id]:not([data-fx])"); if (!f || !window.__notes) return; f.dataset.fx = "1";
    const c = (S.clientes || []).find(x => x.id === f.dataset.id), p = f.querySelector(".sup-boite p"); if (!c || !p) return;
    const tot = (window.__notes.lit(c).d || []).reduce((s, x) => s + (+x.m || 0), 0);
    if (tot > 0) p.insertAdjacentHTML("afterend", `<p>Reste dû : ${(Math.round(tot * 100) % 100 ? tot.toFixed(2).replace(".", ",") : String(Math.round(tot)))} € : c’est effacé aussi.</p>`); }).observe(document.body, { childList: true });

  /* 23/12 (Marie : « même quand je ferme l'appli, je veux que ça reste comme ça ; si je rechange, que ça rechange ») : le tri choisi reste
     (loginail-tri, lu au démarrage par app2.js). Avant (C-14, 04/12) on repartait de « A à Z » à chaque ouverture. Un tri inconnu → A à Z. */
  try { if (!TRIS.some(t => t[0] === S.tri)) S.tri = "az"; } catch (e) {}
  let raf = 0;
  new MutationObserver(() => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; try { liste(); passe(); } catch (e) { console.error(e); } }); }).observe(E, { childList: true, subtree: true });

  /* C-02 : « Voir les 4 autres questions » : on les montre avec un petit glissé (gestes-2111.js enlève « fi-cache ») */
  addEventListener("click", e => { const pl = e.target.closest && e.target.closest(".fc .fi-plus"); if (!pl) return; const c = pl.closest(".fi-carte"); if (c) c.querySelectorAll(":scope>.fi-lg.fi-cache").forEach(x => x.classList.add("fx-montre")); }, true);

  /* C-09 : le clic sur « Lui envoyer son rendez-vous » */
  const copie = t => { try { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).then(() => true, () => false); } catch (x) {} return Promise.resolve(false); };
  addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".fc [data-fx-env]"); if (!b) return; e.preventDefault(); e.stopPropagation();
    const c = (S.clientes || []).find(x => x.id === b.dataset.fxEnv); if (!c) return;
    const debuts = [...E.querySelectorAll(".fc .fp-sem[data-fp-sem]")].map(x => x.dataset.fpSem); if (!debuts.length) return;
    const txt = messageRdv(c, debuts), num = String(c.telephone || "").replace(/[^\d+]/g, "");
    if (num) { window.__fxOuvreLien(`sms:${num}?&body=${encodeURIComponent(txt)}`); return; }
    copie(txt).then(ok => dit(ok ? "Copié ! Colle-le dans son Instagram ou son WhatsApp" : "Je n’arrive pas à copier le message"));
  }, true);

  /* ---------- C-24 : depuis la fiche, « Prendre un rendez-vous » : on retient pour qui ---------- */
  let POUR = null;
  addEventListener("click", e => { const p = e.target.closest && e.target.closest('.fc [data-fi="prdv"]'); POUR = p && window.__ficheId ? window.__ficheId() : (e.target.closest && e.target.closest(".feuille") ? POUR : null); }, true);

  /* ---------- Liste d'attente : « Proposer » (v9.js) ---------- */
  const deDate = s => { const [a, m, d] = String(s).split("-").map(Number); return new Date(a, m - 1, d); };
  /* la personne derrière la ligne « Proposer » touchée : même tri que la liste (v9-clientes.js, ouvreAttente) */
  const triee = () => (window.__att ? window.__att.groupes() : []);
  let PI = -1;
  const laPersonne = () => { const L = [...document.querySelectorAll(".at-ecran .at-p")], p = L[PI]; if (!p) return null;
    const k = [...p.parentElement.children].indexOf(p); return p.parentElement.classList.contains("v9a-cache") ? triee()[k] || null : null; };
  const rouvreListe = () => { const v = E.querySelector('.vue.on [data-atp="voir"]'); if (v) v.click(); else ferme(); };
  const enleve = async a => { const { error } = await sb.from("liste_attente").delete().in("id", a.ids || [a.id]); if (error) throw error; try { await window.__att.charge(true); } catch (x) {}
    rendu();   /* la pastille du sablier suit tout de suite */ };
  let ATTENTE = null;   /* le rendez-vous en cours de saisie pour une personne de la liste (C-07) */
  addEventListener("click", async e => {
    const t = e.target; if (!t || !t.closest) return;
    const pr = t.closest("[data-v9p]"); if (pr) { PI = +pr.dataset.v9p; return; }   /* v9.js ouvre « Proposer » ; on retient laquelle */
    const b = t.closest("[data-v9pa],[data-fx-non]"); if (!b) {
      /* C-24 : la croix de « Proposer » revient à la liste d'attente */
      if (t.closest('[data-a="fermer"]') && E.querySelector(".fc .v9-pr, .fc .fx-non")) { e.preventDefault(); e.stopPropagation(); rouvreListe(); }
      return; }
    const k = b.dataset.v9pa || ""; if (k === "suiv") { PI++; return; }
    if (k !== "oui" && k !== "non" && !b.dataset.fxNon) return;
    e.preventDefault(); e.stopPropagation();
    const a = laPersonne(); if (!a) { if (k === "oui" || k === "non") { ferme(); } return; }
    const prenom = String(a.prenom || "").trim().split(" ")[0] || "Elle";
    /* C-06 : « Elle a dit non » : je la garde ou je l'enlève ? (2 boutons, puis un petit message) */
    if (k === "non") return ouvre(`<div class="fx-non"><h3>${esc(prenom)} a dit non</h3><p>En attente pour ${esc(String(a.presta || "une place").toLowerCase())}. Tu la gardes dans la liste pour une autre place, ou tu l’enlèves ?</p>`
      + `<button type="button" class="fx-p" data-fx-non="garde">La garder dans la liste</button><button type="button" data-fx-non="enleve">L’enlever de la liste</button></div>`);
    if (b.dataset.fxNon === "garde") { rouvreListe(); setTimeout(() => dit(`${prenom} reste dans la liste`), 50); return; }
    if (b.dataset.fxNon === "enleve") { b.disabled = true;
      try { await enleve(a); rouvreListe(); setTimeout(() => dit(`${prenom} n’est plus en attente`), 50); } catch (x) { b.disabled = false; dit("Pas de connexion : réessaie"); } return; }
    /* C-07 : « Elle a dit oui » : le rendez-vous déjà rempli (elle, sa prestation, son jour), sans quitter Clientes */
    if (k === "oui") {
      const c = (a.cliente_id && (S.clientes || []).find(x => x.id === a.cliente_id))
        || (chiffres(a.telephone) && (S.clientes || []).find(x => chiffres(x.telephone) === chiffres(a.telephone))) || null;
      /* 06/12 (D222 partout) : la nouvelle fiche « Nouveau rendez-vous » (nouveau-rdv.js), avec elle, sa prestation et son jour déjà choisis ;
         la pro touche l'heure dans la journée. Noté → elle sort de la liste d'attente ; fermée sans noter → elle y reste. */
      if (window.ouvreNouveauRdv) {
        const nom = String(a.prenom || "").trim() + (a.nom ? " " + String(a.nom).trim() : "");
        const cli = c || { neuve: true, nom: nom.charAt(0).toUpperCase() + nom.slice(1) || "Cliente", tel: a.telephone || null };
        return window.ouvreNouveauRdv("plus", null, null, { cli, presta: a.presta || null, jourChoisi: a.jour && a.jour !== "tous" && (a.jours || []).length < 2 ? deDate(a.jour) : null,   /* 17/12 (D320) : « n'importe quel jour » = pas de jour choisi */
          note: `Une fois noté, ${prenom} sort de la liste d’attente.`,
          apres: async () => { try { await enleve(a); setTimeout(() => dit(`${prenom} n’est plus en liste d’attente`), 2300); } catch (x) {} } });
      }
      /* (secours : l'ancienne fenêtre, si nouveau-rdv.js n'est pas chargé) */
      S.jour = a.jour && a.jour !== "tous" ? deDate(a.jour) : new Date(); S.lundi = lundiDe(S.jour);
      try { await chargeSemaine(); } catch (x) {}
      ATTENTE = { a, prenom, jour: a.jour, avant: (S.rdv || []).filter(r => r.statut !== "annule").length, envoye: false };
      feuilleNouveau(null);
      const f = fc0(), i = f && f.querySelector("#n-cli");
      if (i) { if (c) i.value = nomCli(c);
        else { const nn = f.querySelector('[data-a="n-neuve"]'); if (nn) nn.click(); i.value = String(a.prenom || "").trim(); const tl = f.querySelector("#n-tel"); if (tl) tl.value = a.telephone || ""; }
        i.dispatchEvent(new Event("change", { bubbles: true })); }
      if (f) f.insertAdjacentHTML("beforeend", `<p class="fx-att sous" style="text-align:left;margin:10px 2px 0;font-size:13px">Une fois noté, ${esc(prenom)} sort de la liste d’attente.</p>`);
      /* sa prestation : touchée une fois que la rangée des prestations est prête (rdv.js la rend « plusieurs choix ») */
      const nomP = plat(a.presta);
      setTimeout(() => { const L = prestasDispo(), j = L.findIndex(p => plat(p.nom) === nomP), j2 = j >= 0 ? j : L.findIndex(p => nomP && (plat(p.nom).includes(nomP) || nomP.includes(plat(p.nom))));
        /* (la rangée « Quelle prestation ? » de prestations-rdv.js, ou les pastilles d'origine) */
        const ch = j2 >= 0 && E.querySelector(`.fc [data-np="${j2}"]`); if (ch && !ch.classList.contains("on") && ch.getAttribute("aria-pressed") !== "true") ch.click();
        /* et la 1re heure libre ce jour-là (horaires du salon, rendez-vous déjà pris, pas avant maintenant) : elle peut la changer */
        const jr = new Date(S.jour), h = ((S.site && S.site.donnees && S.site.donnees.horaires) || [])[(jr.getDay() + 6) % 7], mn = t => { const [x, y] = String(t).split(":").map(Number); return x * 60 + (y || 0); };
        const d0 = h && h.d ? mn(h.d) : 9 * 60, f0 = h && h.f ? mn(h.f) : 19 * 60, dur = (N && N.presta && N.presta.duree) || +a.duree || 60, now = new Date();
        const pris = (S.rdv || []).filter(r => r.statut !== "annule" && memeJour(new Date(r.debut), jr)).map(r => [new Date(r.debut), new Date(r.fin)]);
        for (let m = d0; m + dur <= f0; m += 15) { const deb = new Date(jr); deb.setHours(0, m, 0, 0); const fin = new Date(+deb + dur * 60000);
          if (deb < now || pris.some(([x, y]) => x < fin && y > deb)) continue;
          const i = E.querySelector(".fc #n-h"); if (i) { i.value = String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0"); i.dispatchEvent(new Event("change", { bubbles: true })); } break; }
      }, 160);
    }
  }, true);
  /* C-07 : le rendez-vous est noté → elle sort de la liste d'attente (seulement s'il y a VRAIMENT un rendez-vous de plus ce jour-là) */
  addEventListener("click", e => { if (ATTENTE && e.target.closest && e.target.closest('.fc [data-a="nouveau-ok"]')) ATTENTE.envoye = true; }, true);
  setInterval(async () => {
    const A = ATTENTE; if (!A) return; const ouverte = E.classList.contains("fe");
    if (!A.envoye) { if (!ouverte || !E.querySelector(".fc .n-tete")) ATTENTE = null; return; }   /* fermée sans enregistrer : elle reste dans la liste */
    const n = (S.rdv || []).filter(r => r.statut !== "annule").length;
    if (n > A.avant) { ATTENTE = null; try { await enleve(A.a); setTimeout(() => dit(`${A.prenom} n’est plus en liste d’attente`), 2300); } catch (x) {} }
    else if (!ouverte) { A.ferme = A.ferme || Date.now(); if (Date.now() - A.ferme > 5000) ATTENTE = null; }
  }, 300);
})();
