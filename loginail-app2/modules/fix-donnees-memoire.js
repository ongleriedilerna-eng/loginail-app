/* Loginail · 04/12 (corrections « données », avant la v10). Chargé TOUT AU DÉBUT (avant demo-salon.js et app2.js).
   1) La mémoire du téléphone rangée par compte (T-51) : deux comptes sur le même téléphone ne se mélangent plus,
      le salon d'essai a son propre tiroir et n'efface plus le brouillon du vrai compte.
      Principe : les cases ci-dessous gardent leur nom habituel (les pages loginail-creer et Personnaliser les lisent telles quelles),
      mais elles appartiennent à UN compte (« loginail-compte-actif »). Quand le compte change, on range les cases du compte
      d'avant dans son tiroir (« loginail-compte:<id> ») et on ressort celles du nouveau.
      Migration (une seule fois) : les cases sans propriétaire (avant ce correctif) sont données au 1er vrai compte qui s'ouvre
      = les données de Marie restent à Marie, rien n'est perdu.
   2) __unSeul(bouton) : le garde-fou du double toucher (T-45, C-05), partagé par tous les boutons qui enregistrent.
   3) __chargeF100() : les fonds des sites (fonds-100.js de loginail.fr) lus dans une boîte fermée (T-52). */
(function () {
  const ls = (() => { try { return window.localStorage; } catch (e) { return null; } })();
  const lit = k => { try { return ls ? ls.getItem(k) : null; } catch (e) { return null; } };
  const ecrit = (k, v) => { try { if (ls) ls.setItem(k, v); } catch (e) { console.warn("mémoire pleine", k, e); } };
  const enleve = k => { try { if (ls) ls.removeItem(k); } catch (e) {} };

  /* ---------- 1 · les cases qui appartiennent à un compte ---------- */
  const CASES = ["loginail-brouillon", "loginail-import-brouillon", "loginail-msg-relance", "loginail-fidelite", "loginail-a-suppr",
    "loginail-appli-teinte", "loginail-appli-bandeau", "loginail-appli-couleurs", "loginail-tri", "loginail-agenda-vue", "loginail-agenda-heures",
    "loginail-agenda-horaires", "loginail-dispos-presta", "loginail-dispos-vu", "loginail-dispos-resa", "loginail-urssaf-taux", "loginail-urssaf-vl",
    "loginail-caisse-choisi", "loginail-cloche-vu", "loginail-anniv-vu", "loginail-notif", "loginail-ouv-couleurs",
    "loginail-lien-paiement", "loginail-import-main"];   /* 24/12 : son lien de paiement et ses clientes en cours d’ajout ne passent jamais à un autre compte */
     /* 06/12 : les couleurs du logo d'ouverture (vernis.js) vont avec la couleur du compte */
  const ACTIF = "loginail-compte-actif", TIROIR = id => "loginail-compte:" + id, SANS = "sans-compte", DEMO = "demo";
  /* le salon d'essai : exactement la règle de demo-salon.js */
  const enDemo = () => { try { return /[?&]parcours/.test(location.search) || lit("loginail-demo") === "1" || /[?&]salon-essai\b/.test(location.search); } catch (e) { return false; } };
  /* le compte connecté, lu dans la session gardée par Supabase (avant même que l'appli démarre) */
  const compteGarde = () => { const t = lit("sb-scfhaombuptmrlkdhcsl-auth-token"); if (!t) return null;
    try { const o = JSON.parse(t), u = (o && (o.user || (o.currentSession && o.currentSession.user))) || null; return u && u.id ? String(u.id) : null; } catch (e) { return null; } };
  const range = qui => { const o = {}; CASES.forEach(k => { const v = lit(k); if (v != null) o[k] = v; }); if (Object.keys(o).length) ecrit(TIROIR(qui), JSON.stringify(o)); else enleve(TIROIR(qui)); };
  const vide = () => CASES.forEach(enleve);
  const ressort = qui => { const t = lit(TIROIR(qui)); if (!t) return false; try { const o = JSON.parse(t); Object.keys(o).forEach(k => { if (CASES.includes(k)) ecrit(k, o[k]); }); } catch (e) { return false; } enleve(TIROIR(qui)); return true; };
  /* qui = id du compte, "demo" (salon d'essai) ou null (personne de connecté). Rend true si les cases ont changé. */
  function bascule(qui) {
    if (!ls) return false; const avant = lit(ACTIF);
    if (avant === qui || (!avant && !qui)) return false;
    if (!avant && qui !== DEMO) {
      /* ce compte a déjà son tiroir (il s'est déconnecté sur ce téléphone) : on ressort ses cases ;
         ce qui a été tapé sans compte entre-temps est gardé là où son tiroir n'a rien, le reste est mis de côté (jamais perdu) */
      const t = lit(TIROIR(qui)); let o = null; try { o = t ? JSON.parse(t) : null; } catch (e) {}
      if (o) { const sans = {}; CASES.forEach(k => { const v = lit(k); if (k in o) { if (v != null && v !== o[k]) sans[k] = v; ecrit(k, o[k]); } });
        enleve(TIROIR(qui)); if (Object.keys(sans).length) { let s0 = {}; try { s0 = JSON.parse(lit(TIROIR(SANS)) || "{}"); } catch (e) {} ecrit(TIROIR(SANS), JSON.stringify(Object.assign(s0, sans))); } }
      ecrit(ACTIF, qui); return !!o;   /* sinon, migration : les cases sans propriétaire deviennent les siennes */
    }
    if (!avant) range(SANS);                     /* on entre au salon d'essai : ce qui n'a pas de compte est mis de côté, intact */
    else if (avant !== DEMO) range(avant);       /* le compte d'avant garde ses cases dans son tiroir */
    /* (le salon d'essai, lui, ne laisse aucune trace : ses cases sont jetées) */
    vide();
    if (qui) { if (!ressort(qui) && qui !== DEMO) ressort(SANS); ecrit(ACTIF, qui); }
    else { ressort(SANS); enleve(ACTIF); }
    return true;
  }
  /* à la déconnexion volontaire : les données sensibles ne restent pas dans le téléphone
     (liste de clientes collée = noms et numéros ; le brouillon du site s'il est déjà rangé sur le serveur) */
  function oublieSensible(siteSurServeur) { enleve("loginail-import-brouillon"); if (siteSurServeur) enleve("loginail-brouillon"); }
  /* 24/12 (Marie : « j'ai supprimé le compte, j'ai recréé un compte, la couleur est restée ») : compte SUPPRIMÉ = tout ce qu'il avait laissé dans ce
     téléphone part aussi (son tiroir, sa couleur, ses notes, son lien de paiement, les images de son site). Restent : ce qui est au téléphone lui-même
     (hauteur du clavier, icône posée) et ce qui appartient à un AUTRE compte (son numéro est dans le nom de la case). */
  const AU_TEL = ["loginail-clavier", "loginail-icone-posee"], NUMERO = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
  function oublieCompte(qui) {
    if (!ls || !qui) return; const L = []; try { for (let i = 0; i < ls.length; i++) L.push(ls.key(i)); } catch (e) {}
    L.forEach(k => { if (!/^(loginail|pc)-/.test(k) || AU_TEL.includes(k)) return; const n = k.match(NUMERO); if (n && n[0] !== qui) return; enleve(k); });
    if (compteGarde() === qui) enleve("sb-scfhaombuptmrlkdhcsl-auth-token");   /* la connexion d'un compte qui n'existe plus */
    try { const r = indexedDB.open("loginail-looks", 1); r.onupgradeneeded = () => r.result.createObjectStore("images");   /* les images de ses looks (choisir-look.js) */
      r.onsuccess = () => { try { const tx = r.result.transaction("images", "readwrite"), c = tx.objectStore("images").openCursor();
        c.onsuccess = () => { const x = c.result; if (!x) return; if (String(x.key).startsWith(qui + "|")) x.delete(); x.continue(); }; tx.oncomplete = tx.onabort = () => r.result.close(); } catch (e) { r.result.close(); } }; } catch (e) {}
  }
  window.__memoire = { bascule, oublieSensible, oublieCompte, compteGarde, enDemo, CASES };
  /* au démarrage, AVANT que l'appli et les modules lisent leurs cases */
  try { bascule(enDemo() ? DEMO : compteGarde()); } catch (e) { console.warn("mémoire par compte", e); }

  /* ---------- 2 · un seul toucher compte (T-45, C-05) ---------- */
  /* __unSeul(bouton, texte?) : si le bouton travaille déjà → null (le 2e toucher est ignoré).
     Sinon : bouton grisé + « Un instant… » tout de suite, et une fonction « fini » à appeler quand la demande est finie
     (réussie ou ratée) : le bouton revient comme avant s'il est encore à l'écran. */
  window.__unSeul = (b, texte) => {
    if (!b) return () => {}; if (b.__occupe) return null;
    const avant = b.innerHTML, dis = b.disabled; b.__occupe = true; b.disabled = true; b.setAttribute("aria-busy", "true"); b.classList.add("un-instant");
    if (texte !== false && b.tagName === "BUTTON" && b.textContent.trim()) b.textContent = texte || "Un instant…";
    let fait = false;
    return () => { if (fait) return; fait = true; b.__occupe = false; b.removeAttribute("aria-busy"); b.classList.remove("un-instant");
      if (b.isConnected && b.textContent === (texte || "Un instant…")) b.innerHTML = avant; if (b.isConnected) b.disabled = dis; };
  };

  /* ---------- 3 · les fonds des sites, sans exécuter le code de loginail.fr dans l'appli (T-30, T-52) ---------- */
  /* Avant : <script src="https://loginail.fr/loginail-site/fonds-100.js"> (2,77 Mo) chargé dès l'Accueil, exécuté là où la pro est connectée.
     Maintenant : chargé SEULEMENT quand on en a besoin (Mon site, Partager mes dispos, fond en haut des écrans), et exécuté dans une
     boîte fermée (iframe « sandbox » : pas d'accès à la session, aux clientes, ni à la mémoire de l'appli). La boîte renvoie des DONNÉES
     (la liste des fonds, leur style), l'appli refabrique ici les 5 petits outils dont elle se sert (idx, tuile, liste, rond, poseFond).
     Un fond dont le dessin contiendrait du code est ignoré. */
  const SRC = "https://loginail.fr/loginail-site/fonds-100.js";
  window.__F100_BASE = "https://loginail.fr/loginail-site/";
  const DANGER = /<\s*\/?\s*(script|iframe|object|embed|link|meta|base|form|frame|style)\b|\son[a-z]+\s*=|javascript:|srcdoc\s*=/i;
  const fabriqueF100 = D => {
    const F = (D.f || []).filter(x => Array.isArray(x) && typeof x[0] === "string" && typeof x[1] === "string" && !DANGER.test(x[1]));
    D.f = F; D.css = String(D.css || "").replace(/<\/?style/gi, "");
    const st = document.createElement("style"); st.id = "f100-base"; st.textContent = D.css; document.head.appendChild(st);
    const idx = {}; F.forEach((x, i) => { idx[x[0]] = i; });
    const grand = h => /background-image:url\('data:image\/svg\+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20170%20220%22/.test(h);
    const tuile = i => { const h = F[i][1]; return grand(h) ? h.replace("background-size:auto", "background-size:cover") : h; };
    const liste = c => { const r = (window.F100_ROUE || D.roue || []).map(n => idx[n]).filter(v => v != null);
      if (c === "Tous") { const aussi = window.F100_AUSSI != null ? window.F100_AUSSI : D.aussi; if (r.length && !aussi) return r; F.forEach((x, i) => { if (r.indexOf(i) < 0) r.push(i); }); return r; }
      return r.concat(F.map((x, i) => i).filter(i => r.indexOf(i) < 0)).filter(i => (F[i][3] || []).indexOf(c) >= 0); };
    const rond = i => '<span class="rond-f"><div class="f100">' + tuile(i) + "</div></span>";
    const poseFond = (doc, i, fonce) => { const e = doc && doc.querySelector(".ecran"); if (!e) return;
      if (!doc.getElementById("f100-css")) { const c = doc.createElement("style"); c.id = "f100-css";
        c.textContent = D.css + "\n.fond-site{position:absolute!important;inset:0;width:auto!important;height:auto!important;border-radius:0!important;z-index:0}.fond-site .tuile{width:100%!important;height:100%!important;border-radius:0!important}.ecran>.defile{z-index:1}.fond-site:not(.fonce)::after{content:\"\";position:absolute;inset:0;z-index:2;background:rgba(246,243,239,.42)}"; doc.head.appendChild(c); }
      const v = e.querySelector(":scope>.fond-site"); if (v) v.remove(); if (i == null || i < 0) return;
      e.insertAdjacentHTML("afterbegin", '<div class="f100 fond-site' + (fonce && !F[i][2] ? " fonce" : "") + '">' + tuile(i) + "</div>"); };
    const flacon = c => '<i class="pastille" style="--c:' + String(c).replace(/["<>]/g, "") + '"></i>';
    window.FONDS100 = D;
    window.F100 = { idx, tuile, liste, rond, poseFond, flacon, R: { ac: (D.coul && D.coul[0] && D.coul[0][1]) || "#1E1C1B", fonce: false }, CAT: D.CAT || {} };
  };
  let P = null;
  window.__chargeF100 = () => {
    if (window.F100) return Promise.resolve(true);
    if (P) return P;
    P = new Promise(res => {
      const ifr = document.createElement("iframe"); let fini = false;
      const fin = ok => { if (fini) return; fini = true; removeEventListener("message", recoit); clearTimeout(t); ifr.remove(); if (!ok) P = null; res(ok); if (ok) try { dispatchEvent(new Event("f100")); } catch (e) {} };
      const recoit = m => { if (m.source !== ifr.contentWindow || !m.data || m.data.f100 === undefined) return;
        if (!m.data.f100) return fin(false);
        try { fabriqueF100(m.data.f100); fin(true); } catch (e) { console.warn("fonds", e); fin(false); } };
      addEventListener("message", recoit);
      const t = setTimeout(() => fin(false), 20000);
      ifr.setAttribute("sandbox", "allow-scripts"); ifr.setAttribute("aria-hidden", "true"); ifr.tabIndex = -1;
      ifr.style.cssText = "position:fixed;width:1px;height:1px;left:-10px;top:-10px;border:0;opacity:0;pointer-events:none";
      ifr.srcdoc = '<!doctype html><meta charset="utf-8"><script src="' + SRC + '"><\/script><script>(function(){var D=window.FONDS100;'
        + 'try{parent.postMessage({f100:D?{f:D.f,css:D.css,roue:D.roue,aussi:D.aussi,coul:D.coul,cats:D.cats,CAT:(window.F100&&F100.CAT)||{}}:null},"*")}catch(e){parent.postMessage({f100:null},"*")}})()<\/script>';
      (document.body || document.documentElement).appendChild(ifr);
    });
    return P;
  };
})();
