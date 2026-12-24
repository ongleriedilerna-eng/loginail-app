/* ===== 29/11 (Marie, D159 + « 29/11 soir · couleurs du Pro choisies ») : l'appli gratuite reste simple, ce qui est Pro reste VISIBLE avec un cadenas =====
   Maquettes qui font foi : maquettes/pro-couleurs-2911/index.html (version B « À la couleur de son appli ») et gratuit-pro (structure).
   · Accueil : plus AUCUN Oui/Non. Aujourd'hui, Mon site (en brouillon + « Le mettre en ligne › » dans sa couleur), Ma caisse.
   · Réglages : carte « Loginail Pro » EN HAUT, pleine dans la couleur d'accent de SON appli (les 7 teintes de vernis.js, --v-acc),
     bouton blanc « Activer Pro » ; une fois Pro : « Tu es Pro · gérer mon abonnement › ».
   · « Avec Loginail Pro » : Réservation en ligne, Rappel SMS la veille, Acompte à la réservation, SMS d'anniversaire.
     Gratuit : petit cadenas DESSINÉ + « Pro » sur une pastille claire (--v-rose) → toucher = écran Pro. Pro : interrupteurs dans sa couleur.
   · Écran « Passe à Loginail Pro » : prix en grand sans cadre, 3 lignes séparées par des traits fins, bouton plein dans sa couleur,
     textes obligatoires d'Apple (renouvellement, Restaurer mes achats, Conditions, Confidentialité).
     « Tu es Pro » : l'interrupteur noir du logo s'allume (le seul mouvement, 0,6 s).
   · Achat : dans l'appli iPhone, achat Apple (outil NativePurchases, produit fr.loginail.abonnement.mensuel), le reçu part au serveur
     (fonction apple-abonnement) qui ouvre l'abonnement ; « Pro » = abonnements.statut essai/actif (ou offert).
     Sur app.loginail.fr (navigateur) : on ne vend rien, on dit d'ouvrir l'appli iPhone. Salon d'essai : « Activer Pro » fait semblant.
   · Plus AUCUNE étoile ✦ (symbole d'une appli concurrente).
   Le blocage côté serveur (D140 : pas Pro = pas de site en ligne) n'est PAS ici. */
(function () {
  /* 03/12 (D200, D208) : au mois (choisi d'office) OU à l'année, 7 jours gratuits par Apple pour un 1er abonnement.
     Produits créés le 03/12 dans App Store Connect (groupe « Loginail Plus ») ; la fonction apple-abonnement accepte les deux. */
  const PRODUITS = { mois: "fr.loginail.abonnement.mensuel", an: "fr.loginail.abonnement.annuel" };
  const PRIX0 = { mois: "49,99 €", an: "509,99 €" };
  const estLoginail = id => id === PRODUITS.mois || id === PRODUITS.an;
  const NP = () => { try { return window.Capacitor && Capacitor.isNativePlatform && Capacitor.isNativePlatform() && Capacitor.Plugins && Capacitor.Plugins.NativePurchases || null; } catch (e) { return null; } };
  const P = { ligne: null, lu: false, charge: false, produits: {}, choix: "mois", occupe: false };
  const lit = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  const ecrit = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
  const demo = () => !!window.SB_DEMO;
  const est = () => demo() ? lit("loginail-demo-pro", "") === "1" : !!(P.ligne && (P.ligne.offert === true || P.ligne.statut === "essai" || P.ligne.statut === "actif"));
  const prix = (k = "mois") => (P.produits[k] && P.produits[k].priceString) || PRIX0[k];
  /* un seul essai par compte Apple (Apple le refuse de toute façon) : si elle a déjà eu un abonnement, on ne le promet pas */
  const essaiPossible = () => !(P.ligne && (P.ligne.apple_original_id || ["arrete", "impaye"].includes(P.ligne.statut)));
  const parQuoi = k => k === "an" ? "par an" : "par mois";

  /* ---------- l'abonnement (lu une fois au démarrage, puis après un achat) ---------- */
  async function lisLigne() {
    if (!demo()) try { const { data, error } = await sb.from("abonnements").select("*").maybeSingle(); if (!error) { P.ligne = data || null; P.sur = true; } } catch (e) { console.warn(e); }
    P.lu = true;
  }
  /* salon d'essai : gratuit = site en brouillon, Pro = site en ligne (comme pour une vraie pro) */
  const demoSite = () => { if (demo() && S.site) S.site.en_ligne = est(); };
  const charge = () => { demoSite(); if (P.charge || !S.user) return; P.charge = true; lisLigne().then(() => { if (est() && S.pret !== false) try { rendu(); } catch (e) {} }); };
  /* 05/12 (Marie, iPhone : « dans Réglages, Mon salon et Tu as Loginail Plus, ça saute ») : avant, l'abonnement n'était lu qu'APRÈS
     le 1er affichage de l'Accueil. Si elle allait vite dans Réglages, elle voyait d'abord la version gratuite (« Essayer 7 jours », cadenas),
     puis tout se redessinait en « Tu as Loginail Plus » et l'écran sautait. Maintenant il est lu au démarrage, en même temps que ses
     clientes et son agenda (sans les ralentir) : le 1er affichage est déjà le bon. Réseau très lent : on n’attend pas plus de 2,5 s. */
  const ct0 = window.chargeTout;
  if (typeof ct0 === "function") window.chargeTout = async function () {
    const u = S.user && S.user.id;
    if (!u || P.qui === u) return ct0.apply(this, arguments);
    P.qui = u; P.ligne = null; P.lu = P.sur = false; P.charge = true;   /* une autre pro sur le même téléphone : on relit le sien */
    const l = lisLigne().then(() => { if (est() && S.pret) try { rendu(); } catch (e) {} });   /* lu après l'affichage (réseau lent) : comme avant */
    const r = await ct0.apply(this, arguments);
    await Promise.race([l, new Promise(ok => setTimeout(ok, 2500))]);
    return r;
  };

  /* ---------- le dessin ---------- */
  const st = document.createElement("style");
  st.textContent = `
#E .pro-carte{margin:6px 0 4px;border-radius:24px;padding:24px 22px 22px;background:var(--v-acc,#B5475E);color:#fff;text-align:center;transition:background .3s}
#E .pro-carte h3{margin:0;font:650 27px/1.15 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em}
#E .pro-carte p{margin:8px 0 0;font-size:15px;line-height:1.5}
#E .pro-carte .pro-prix{margin-top:6px;font-size:13px;color:rgba(255,255,255,.78)}
#E .pro-carte .pro-b{display:block;width:100%;margin-top:18px;border:0;border-radius:99px;padding:15px 18px;background:#fff;color:var(--v-acc,#B5475E);font:500 15px Jost,-apple-system,sans-serif;cursor:pointer;transition:transform .12s}
#E .pro-carte .pro-b:active,#E .pw-achat:active{transform:scale(.97)}
#E .pro-carte.est{padding:20px 22px 18px}
#E .pro-carte .pro-gere{display:block;margin:6px auto 0;border:0;background:none;color:#fff;font:15px Jost,-apple-system,sans-serif;cursor:pointer;padding:6px}
#E .pro-l .pro-ic,#E .pro-l .s5-ic.pro-ic{flex:none;width:34px;height:34px;border-radius:10px;background:var(--v-rose,#F5E6E4);color:var(--v-acc,#B5475E);display:grid;place-items:center;margin-right:12px}
#E .pro-l{cursor:pointer}
#E .pro-l .t{flex:1;min-width:0}
#E .pro-cad{flex:none;display:inline-flex;align-items:center;gap:5px;margin-left:10px;padding:5px 10px;border-radius:99px;background:var(--v-rose,#F5E6E4);color:var(--v-acc,#B5475E);font-size:12px;font-weight:500;white-space:nowrap}
#E .pro-cad svg{width:12px;height:13px;flex:none}
#E .pro-liste .sw.on{background:var(--v-acc,#B5475E)}
#E .pro-site{display:flex;gap:14px;align-items:center;padding:14px 16px;border-radius:22px;background:#fff;cursor:pointer}
#E .pro-mini{flex:none;width:58px;height:76px;border-radius:12px;background:var(--v-h1,#F2D7D6);display:grid;place-items:center;font-size:22px}
#E .pro-site .t{flex:1;min-width:0}
#E .pro-site b{display:block;font-weight:500;font-size:16px;overflow-wrap:anywhere}
#E .pro-site .pro-et{display:block;font-size:13px;color:var(--v-doux,#776D64);margin-top:3px}
#E .pro-past{display:inline-block;margin-top:7px;font-size:11px;padding:3px 9px;border-radius:99px;background:var(--v-rose,#F5E6E4);color:var(--v-acc,#B5475E)}
#E .pro-lien{display:block;margin-top:8px;padding:2px 0;border:0;background:none;font:13.5px Jost,-apple-system,sans-serif;color:var(--v-acc,#B5475E);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#E .pro-caisse{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:16px 18px;border-radius:22px;background:#fff;cursor:pointer;font-size:15px}
#E .pro-caisse b{font:650 24px LoginailTitre,Jost,sans-serif;white-space:nowrap}
#E .pw{position:absolute;inset:0;z-index:85;background:var(--v-c,#F4EFEB);display:flex;flex-direction:column;overflow:hidden;border-radius:28px 28px 0 0;transform:translateY(102%);transition:transform .45s cubic-bezier(.32,.72,0,1),border-radius .15s .3s}
#E .pw.on{transform:none}#E .pw.on:not(.part){border-radius:0}
#E .pw-d{flex:1;min-height:0;overflow-y:auto;padding:0 24px 20px;scrollbar-width:none;container-type:size}
#E .pw-vu{box-sizing:border-box;min-height:min(100cqh,540px + env(safe-area-inset-top));display:flex;flex-direction:column;padding:calc(22px + env(safe-area-inset-top)) 0 18px}
#E .pw h2{margin:0 52px 0 0;font:650 33px/1.2 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em;color:var(--v-fonce,#1E1C1B)}
#E .pw-vu h2{white-space:nowrap}
@media (max-width:350px){#E .pw .pw-vu h2{font-size:18px!important}}
#E .pw h2 em{color:var(--v-acc,#B5475E);font-style:normal}
#E .pw-prix b{display:block;white-space:nowrap;font:650 min(32px,8.4vw)/1.15 LoginailTitre,Jost,sans-serif;color:var(--v-fonce,#1E1C1B)}
#E .pw-prix span{display:block;margin-top:2px;font-size:14px;color:var(--v-doux,#776D64)}
/* 02/12 soir (D191, Marie : « La C ») : les 5 choses du Pro, chacune avec son icône rose clair et une petite phrase */
#E .pw-prix{margin-top:8px}
#E .pw-inc{margin-top:14px;flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:5px}
#E .pw-inc>div{display:flex;align-items:center;gap:13px}
#E .pw-ic{flex:none;width:32px;height:32px;border-radius:9px;background:var(--v-rose,#F5E6E4);color:var(--v-acc,#B5475E);display:grid;place-items:center}
#E .pw-ic svg{width:18px;height:18px}
#E .pw-inc b{display:block;font-weight:500;font-size:16px;line-height:1.25;color:var(--v-fonce,#1E1C1B)}
#E .pw-inc small{display:block;font-size:13.5px;line-height:1.3;color:var(--v-doux,#776D64);margin-top:1px}
@container (max-height:450px){#E .pw .pw-inc small{display:none}#E .pw .pw-inc b{font-size:15.5px}#E .pw .pw-vu{padding-top:calc(18px + env(safe-area-inset-top));padding-bottom:12px}#E .pw .pw-prix{margin-top:2px}#E .pw .pw-inc{margin-top:10px}#E .pw .pw-ic{width:28px;height:28px}}
/* 24/12 : au mois / à l'année côte à côte, juste au-dessus du bouton */
#E .pw-pied{position:relative;z-index:1;flex:none;padding:10px 24px calc(12px + env(safe-area-inset-bottom));background:var(--v-c,#F4EFEB)}
#E .pw-pied::before{content:"";position:absolute;left:0;right:0;bottom:100%;height:22px;background:linear-gradient(to top,var(--v-c,#F4EFEB),transparent);pointer-events:none}
#E .pw-choix{display:flex;gap:10px}
#E .pw-ch{flex:1;min-width:0;padding:9px 14px 10px;border-radius:18px;border:0;box-shadow:inset 0 0 0 1px var(--v-ligne,#E9E1DA);background:#fff;text-align:left;font:15px Jost,-apple-system,sans-serif;color:var(--v-fonce,#1E1C1B);cursor:pointer;transition:transform .1s ease-out,box-shadow .2s}
#E .pw-ch:active{transform:scale(.97)}
#E .pw-ch[aria-checked="true"]{box-shadow:inset 0 0 0 2px var(--v-acc,#B5475E)}
#E .pw-ch small{display:block;font-size:13.5px;line-height:20px;color:var(--v-doux,#776D64);white-space:nowrap}
#E .pw-ch b{display:block;font-weight:500;font-size:18px;line-height:1.25;white-space:nowrap}
@media (max-width:359px){#E .pw .pw-puis{min-height:34px}}
#E .pw-puis{margin:8px -14px 0;font-size:13px;line-height:17px;text-align:center;text-wrap:balance;color:var(--v-doux,#776D64)}
#E .pw-eco{display:inline-block;margin-left:6px;padding:0 7px;border-radius:99px;background:var(--v-rose,#F5E6E4);color:var(--v-acc,#B5475E);font-size:12px;line-height:18px;font-weight:500}
#E .pro-fin{display:flex;gap:12px;align-items:center;padding:14px 16px;border-radius:22px;background:var(--v-rose,#F5E6E4);color:var(--v-fonce,#1E1C1B);font-size:14.5px;line-height:1.45;cursor:pointer}
#E .pro-fin b{font-weight:500}
#E .pro-fin span.l{color:var(--v-acc,#B5475E);white-space:nowrap}
#E .pw-pose{margin:0;font-size:14px;line-height:1.5;color:var(--v-doux,#776D64)}
#E .pw-achat{display:block;width:100%;margin-top:10px;border:0;border-radius:99px;padding:16px 18px;background:var(--v-acc,#B5475E);color:#fff;font:500 15.5px Jost,-apple-system,sans-serif;cursor:pointer;transition:transform .12s}
#E .pw-achat[disabled]{opacity:.6}
#E .pw-legal{margin-top:12px;font-size:11.5px;line-height:1.5;color:var(--v-doux,#776D64);text-align:center}
#E .pw-legal a{text-decoration:underline;text-underline-offset:2px;cursor:pointer;color:inherit;display:inline-block;padding:12px 10px;font-size:13px}
#E .pw-x{position:absolute;z-index:2;top:calc(12px + env(safe-area-inset-top));right:14px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(30,28,27,.07);color:var(--v-fonce,#1E1C1B);font:300 26px/1 Jost,sans-serif;display:grid;place-items:center;cursor:pointer;padding:0}
#E .pw-lien{min-height:44px}
#E .pw-lien{display:block;margin:10px auto 0;padding:6px 10px;border:0;background:none;font:14px Jost,-apple-system,sans-serif;color:var(--v-fonce,#1E1C1B);text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#E .pw-lien.gris{color:var(--v-doux,#776D64);margin-top:2px}
/* 22/12 (D393, Marie : « La A ») : l'écran d'après achat. Tout l'écran prend la couleur de l'icône, le vrai logo (pilule + ongle, celui de l'ouverture)
   arrive éteint puis s'allume en grand, la couleur part du logo. Le bouton est collé en bas, « Plus tard » dessous.
   Le titre : la règle générale de typo-ciel.js (#E .pw h2, 20 px) le rapetissait ; ici il fait 40. */
#E .pw-fini{position:absolute;inset:0;display:flex;flex-direction:column;overflow:hidden;text-align:center;background:var(--v-c,#F4EFEB);animation:pw-fondu .2s ease both}
@keyframes pw-fondu{from{opacity:0}}
#E .pw-ciel{position:absolute;inset:0;background:var(--v-acc,#2F4C7A);background:linear-gradient(180deg,color-mix(in oklab,var(--v-acc,#2F4C7A) 60%,#fff) 0%,color-mix(in oklab,var(--v-acc,#2F4C7A) 84%,var(--v-fonce,#1C2B4B)) 42%,color-mix(in oklab,var(--v-acc,#2F4C7A) 42%,var(--v-fonce,#1C2B4B)) 100%);clip-path:circle(0px at var(--ox,50%) var(--oy,38%));transition:clip-path .6s cubic-bezier(.2,.7,.2,1)}
#E .pw-fini.ciel .pw-ciel{background:linear-gradient(180deg,#86B1DC 0%,#5682B8 34%,#2F4C7A 100%)}
#E .pw-fini.on .pw-ciel{clip-path:circle(150% at var(--ox,50%) var(--oy,38%))}
#E .pw-haut{position:relative;flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;padding:calc(40px + env(safe-area-inset-top)) 28px 0}
#E .pw-logo{width:196px;margin:0 0 36px}
#E .pw-logo svg{display:block;width:100%;overflow:visible}
#E .pw-logo .pil,#E .pw-logo .bord{fill:#D5DFEC;transition:fill .25s ease}
#E .pw-logo .int{fill:#fff;transition:fill .25s ease}
#E .pw-logo .ref{fill:none;stroke:#fff;stroke-width:9;stroke-linecap:round;opacity:0;transition:opacity .25s ease .12s}
#E .pw-logo .ongle{transform:translateX(-150px);transition:transform .42s cubic-bezier(.3,1.25,.5,1);transition:transform .42s linear(0,0.018,0.065,0.131,0.208,0.291,0.376,0.459,0.538,0.611,0.677,0.736,0.788,0.833,0.871,0.903,0.93,0.952,0.969,0.983,0.994,1.001,1.007,1.011,1.013,1.015,1.015,1.015,1.014,1.013,1.012,1.011,1.01,1.008,1.007,1.006,1.005,1.004,1.003,1.003,1)}
#E .pw-fini.on .pw-logo .ongle{transform:none}
#E .pw-fini.on .pw-logo .pil,#E .pw-fini.on .pw-logo .bord{fill:#fff}
#E .pw-fini.on .pw-logo .int{fill:var(--v-acc,#2F4C7A);fill:color-mix(in oklab,var(--v-acc,#2F4C7A) 72%,#fff)}
#E .pw-fini.ciel.on .pw-logo .int{fill:#6F9BCB}
#E .pw-fini.on .pw-logo .ref{opacity:.9}
#E .pw .pw-fini h2{margin:0 0 14px!important;font:700 40px/1.05 LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em!important;color:#fff}
#E .pw-fini p{margin:0;color:#fff;font:400 16.5px/1.5 Jost,-apple-system,sans-serif;text-wrap:balance}
#E .pw-bas{position:relative;flex:none;padding:0 24px calc(26px + env(safe-area-inset-bottom))}
#E .pw-blanc{display:block;width:100%;min-height:56px;border:0;border-radius:99px;padding:0 18px;background:#fff;color:var(--v-fonce,#1C2B4B);font:500 17px Jost,-apple-system,sans-serif;cursor:pointer;transition:transform .1s ease-out}
#E .pw-blanc:active{transform:scale(.97)}
#E .pw-tard{display:block;margin:6px auto 0;min-height:44px;padding:0 16px;border:0;background:none;color:rgba(255,255,255,.9);font:400 15px Jost,-apple-system,sans-serif;cursor:pointer}
#E .pw-fini .m{opacity:0;transform:translateY(10px);transition:opacity .35s ease,transform .45s cubic-bezier(.2,.7,.2,1)}
#E .pw-fini.on .m{opacity:1;transform:none}
#E .pw-fini.on .m1{transition-delay:.26s}#E .pw-fini.on .m2{transition-delay:.32s}#E .pw-fini.on .m3{transition-delay:.42s}#E .pw-fini.on .m4{transition-delay:.48s}
@media (max-width:359px){#E .pw .pw-fini h2{font-size:33px!important}#E .pw-haut{padding-left:20px;padding-right:20px}#E .pw-logo{width:168px}#E .pw-fini p{font-size:15.5px}}
@media (prefers-reduced-motion:reduce){#E .pw{transform:none;opacity:0;transition:opacity .2s}#E .pw.on{opacity:1}#E .pw-fini{animation:none}#E .pw-ciel{clip-path:none;opacity:0;transition:opacity .2s ease}#E .pw-fini.on .pw-ciel{clip-path:none;opacity:1}#E .pw-logo .ongle{transition:none}#E .pw-fini .m{transform:none;transition:opacity .2s ease;transition-delay:0s!important}}`;
  document.head.appendChild(st);

  const CAD = '<svg viewBox="0 0 12 13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><rect x="1.3" y="5.6" width="9.4" height="6.6" rx="2"/><path d="M3.4 5.6V4a2.6 2.6 0 0 1 5.2 0v1.6"/></svg>';
  const ic = d => `<span class="s5-ic pro-ic" aria-hidden="true"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg></span>`;
  const IC = {
    resa: '<rect x="4" y="5.5" width="16" height="14" rx="3"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4M9 14.5l2 2 4-4"/>',
    rappel: '<path d="M5 6h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-8l-4 3.5V16H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z"/>',
    acompte: '<rect x="3" y="6" width="18" height="12.5" rx="2.5"/><path d="M3 10.5h18M7 15h4"/>',
    anniv: '<path d="M5 20v-7h14v7zM4 20h16M12 13V9.5M12 6.8c-.8-.9-.8-1.8 0-2.8.8 1 .8 1.9 0 2.8z"/><path d="M5 16c1.5 1 2.8 1 4.2 0 1.4 1 2.8 1 4.2 0 1.4 1 2.8 1 4.2 0"/>' };

  /* ---------- les réglages Pro (mêmes données que la 1re version, premier-jour.js) ---------- */
  const br = () => (typeof brouillon === "function" && brouillon()) || {};
  const ecritBr = f => { const b = br(); f(b); localStorage.setItem("loginail-brouillon", JSON.stringify(b)); if (S.site) S.site.donnees = Object.assign({}, S.site.donnees, b); };
  const regles = () => Object.assign({ acompte: true, montant: "15 €", frais: "Rien" }, br().regles || (S.site && S.site.donnees && S.site.donnees.regles) || {});
  const LIGNES = () => { const r = regles(), p = S.profil || {};
    return [
      ["resa", "Réservation en ligne", "Tes clientes réservent sur ton site"],
      ["rappel", "Rappel SMS la veille", p.rappel_off ? "Pas de rappel" : "Moins de lapins"],
      ["acompte", "Acompte à la réservation", r.acompte ? `${r.montant || "15 €"}, déduit du prix le jour J` : "Pas d’acompte"],
      ["anniv", "SMS d’anniversaire", p.anniv_off ? "Pas de SMS d’anniversaire" : "Aux clientes fidèles qui ont dit oui"]]; };
  const allume = k => { const r = regles(), p = S.profil || {}; return k === "rappel" ? !p.rappel_off : k === "anniv" ? !p.anniv_off : k === "acompte" ? !!r.acompte : false; };

  function carte() {
    if (est()) return `<div class="pro-carte est"><h3>Tu as Loginail Plus</h3><button class="pro-gere" data-pro-gerer>Gérer mon abonnement</button></div>`;   /* 04/12 (R-16) : sans « · » ni flèche */
    return `<div class="pro-carte"><h3>Loginail Plus</h3><p>Ton site en ligne, tes réservations<br>et tes rappels SMS.</p>
      <div class="pro-prix">${essaiPossible() ? `7 jours gratuits, puis ${esc(prix())} par mois` : `${esc(prix())} par mois`} · sans engagement</div><button class="pro-b" data-pro-ouvre>Activer</button></div>`;
  }

  /* ---------- Réglages ---------- */
  const re0 = VUES.re;
  VUES.re = () => {
    const h = re0(); if (!S.user) return h; charge();
    const f = document.createElement("div"); f.innerHTML = h; const pro = est();
    const K = t => [...f.querySelectorAll(".k")].find(k => k.textContent.trim().indexOf(t) === 0);
    const sec = k => (k && k.nextElementSibling && k.nextElementSibling.classList.contains("liste")) ? k.nextElementSibling : null;
    const enleve = k => { if (!k) return; const l = sec(k); if (l) l.remove(); k.remove(); };
    /* l'ancienne ligne « Réservation en ligne » (son interrupteur garde tout ce qu'il fait déjà : resa-coupee.js, app2.js) */
    const sw = f.querySelector('[data-a="resa-sw"]'), resaL = sw ? sw.closest(".ligne") : [...f.querySelectorAll(".ligne")].find(l => /^Réservation en ligne/.test((l.querySelector(".t") || l).textContent.trim()));
    const rcL = f.querySelector('[data-rc="moyens"]');
    let lignes = "";
    LIGNES().forEach(([k, t, s]) => {
      if (!pro) { lignes += `<div class="ligne pro-l" data-pro-ouvre role="button" aria-label="${t} : avec Loginail Plus">${ic(IC[k])}<div class="t">${t}<span>${esc(s)}</span></div><span class="pro-cad">${CAD}Plus</span></div>`; return; }
      if (k === "resa") { lignes += `<div class="ligne pro-l" data-pro-resa>${ic(IC[k])}</div>`; return; }
      lignes += `<div class="ligne pro-l">${ic(IC[k])}<div class="t">${t}<span>${esc(s)}</span></div><button class="sw${allume(k) ? " on" : ""}" data-pro-sw="${k}" aria-label="${t}" aria-pressed="${allume(k)}"></button></div>`;
    });
    const bloc = `<div class="k">Avec Loginail Plus</div><div class="liste pro-liste">${lignes}</div>`;
    const kSalon = K("Mon salon"), apres = sec(kSalon) || kSalon;
    if (apres) apres.insertAdjacentHTML("afterend", bloc); else f.insertAdjacentHTML("beforeend", bloc);
    const place = f.querySelector("[data-pro-resa]");
    if (place) { if (resaL) { const i = place.firstElementChild; resaL.querySelectorAll(".s5-ic").forEach(x => x.remove()); resaL.insertBefore(i, resaL.firstChild); resaL.classList.add("pro-l"); place.replaceWith(resaL); if (rcL) resaL.after(rcL); }
      else place.remove(); }
    else { if (resaL) resaL.remove(); if (rcL) rcL.remove(); }
    if (!pro) { enleve(K("Mes réservations")); enleve(K("SMS à mes clientes")); }   /* rien à régler tant que ce n'est pas en ligne : le cadenas le dit */
    else { const kr = K("Mes réservations"), lr = sec(kr); if (lr && !lr.children.length) enleve(kr); }
    /* la carte Pro, tout en haut */
    const haut = f.querySelector(".v-haut") || f.querySelector(".tete");
    if (haut) haut.insertAdjacentHTML("afterend", carte()); else f.insertAdjacentHTML("afterbegin", carte());
    return f.innerHTML;
  };

  /* ---------- Accueil : sans Oui/Non ; Mon site (brouillon) et Ma caisse ---------- */
  const caisseDuJour = () => { const n = new Date(); return (S.tickets || []).filter(t => { const d = new Date(t.cree_le); return d.getDate() === n.getDate() && d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear(); }).reduce((a, t) => a + (+t.total || 0), 0); };
  const acc0 = VUES.acc;
  VUES.acc = () => {
    const h = acc0(); if (!S.user) return h; charge();
    const f = document.createElement("div"); f.innerHTML = h; const pro = est();
    /* plus aucun interrupteur sur l'Accueil : la carte « Ma caisse » à bouton, la question « Être prévenue ? » */
    f.querySelectorAll('[data-su="acc-caisse"]').forEach(s => { const l = s.closest(".liste"), a = s.closest(".acc-caisse");
      if (l) { const k = l.previousElementSibling; if (k && k.classList.contains("k")) k.remove(); l.remove(); } else if (a) a.remove(); });
    if (!pro) f.querySelectorAll('[data-su="notif-oui"]').forEach(s => { const a = s.closest(".acc-caisse"); if (a) a.remove(); });
    /* 03/12 (D208, garde-fou) : « Ton essai finit dans 2 jours » (seulement si elle n'a pas déjà arrêté) */
    const l = P.ligne;
    if (l && l.statut === "essai" && l.essai_fin && !l.arret_prevu && !l.offert) {
      /* 23/12 : on compte les JOURS du calendrier, plus des tranches de 24 h : un essai qui finit aujourd'hui à 15 h disait « finit demain » le matin même, et elle était débitée l'après-midi */
      const jour0 = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x.getTime(); };
      const reste = Math.round((jour0(l.essai_fin) - jour0(Date.now())) / 864e5);
      if (reste >= 0 && reste <= 2) {
        const an = l.apple_produit === PRODUITS.an, quand = reste <= 0 ? "aujourd’hui" : reste === 1 ? "demain" : "dans 2 jours";
        const tete = f.querySelector(".v-haut") || f.querySelector(".tete");
        const bloc = `<div class="pro-fin" data-pro-gerer role="button"><div><b>Ton essai finit ${quand}.</b> Ensuite ${esc(prix(an ? "an" : "mois"))} ${parQuoi(an ? "an" : "mois")}${an ? ". Tu arrêtes le renouvellement quand tu veux" : ", sans engagement"}. <span class="l">Gérer ›</span></div></div>`;
        if (tete) tete.insertAdjacentHTML("afterend", bloc); else f.insertAdjacentHTML("afterbegin", bloc);
      }
    }
    /* Mon site : tant qu'il n'est pas en ligne */
    const b = br(), s = S.site, nom = b.nom || (S.profil && S.profil.nom_salon) || "Mon site";
    let add = "";
    if ((s || b.nom) && !(s && s.en_ligne)) add += `<div class="k">Mon site</div><div class="pro-site" data-go="si"><div class="pro-mini" aria-hidden="true">${esc(b.emo || "💅")}</div><div class="t"><b>${esc(nom)}</b>
      <span class="pro-et">En brouillon : toi seule le vois.</span><span class="pro-past">Brouillon</span><button class="pro-lien" data-pro-ligne>Le mettre en ligne ›</button></div></div>`;
    add += `<div class="k">Ma caisse</div><div class="pro-caisse" data-a="caisse" role="button"><span>Encaissé aujourd’hui</span><b>${euros(Math.round(caisseDuJour() * 100) / 100) || "0 €"}</b></div>`;
    let fin = f.querySelector(".dsp-ouvre"); while (fin && fin.parentNode !== f) fin = fin.parentNode;
    if (fin) fin.insertAdjacentHTML("beforebegin", add); else f.insertAdjacentHTML("beforeend", add);
    return f.innerHTML;
  };

  /* ---------- l'écran « Passe à Loginail Pro » ---------- */
  /* 02/12 soir (D191, maquette site/idees/pro-0212 « C ») : les 5 choses du Pro (site, réservations, SMS, cartes cadeaux D184, dépenses D172) */
  /* 24/12 (Marie : « il cache le truc avec marqué tes dépenses », « t'es sûr, il n'y a rien de plus ? ») : les 8 choses DÉJÀ comprises (rien d'ajouté au Plus, D191) */
  const INCLUS = [
    ['<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>', "Ton site en ligne", "Tes clientes te trouvent et voient tes ongles"],
    ['<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4"/>', "Tes réservations 24 h/24", "Elles réservent et déplacent sans t’écrire"],
    ['<path d="M4 5.5h16v10H10l-4 3.5v-3.5H4z"/>', "Tes rappels SMS illimités", "Moins de lapins"],
    ['<rect x="3" y="6" width="18" height="12.5" rx="2.5"/><path d="M3 10.5h18M7 15h4"/>', "L’acompte à la réservation", "Ou sa carte en garantie, c’est toi qui choisis"],
    ['<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', "Tes places annulées reproposées", "Ta liste d’attente est prévenue toute seule"],
    ['<path d="M5 20v-7h14v7zM4 20h16M12 13V9.5M12 6.8c-.8-.9-.8-1.8 0-2.8.8 1 .8 1.9 0 2.8z"/>', "Le SMS d’anniversaire", "Il part tout seul à tes clientes fidèles"],
    ['<rect x="3.5" y="9" width="17" height="11.5" rx="2"/><path d="M3.5 13h17M12 9v11.5M12 9c-1.5-4-6-4-5-1.2.6 1.2 5 1.2 5 1.2zm0 0c1.5-4 6-4 5-1.2-.6 1.2-5 1.2-5 1.2z"/>', "Tes cartes cadeaux", "De l’argent en plus, sans travail en plus"],
    ['<path d="M5 20V12M10 20V7M15 20v-5M20 20V4"/>', "Tes dépenses", "Ce qu’il te reste vraiment, chaque mois"]
  ].map(([d, t, p]) => `<div><span class="pw-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}</svg></span><span><b>${t}</b><small>${p}</small></span></div>`).join("");
  const couche = () => E.querySelector(":scope>.pw:not(.part)");
  /* 23/12 (Marie : « tout ce qu'on touche, ça s'ouvre pas en mode joli ») : elle monte du bas et repart par le même chemin ; le pouce la tire (feuille-tirable.js) */
  const fermePw = () => { const c = couche(); if (c) c.__ferme(); };
  function ecranPro(garde) {
    if (!garde) P.choix = "mois";   /* D200 : « au mois » choisi d'office à chaque ouverture */
    const c = couche() || document.createElement("div");
    const neuf = !c.isConnected; c.className = neuf ? "pw" : "pw on"; c.setAttribute("role", "dialog"); c.setAttribute("aria-modal", "true"); c.setAttribute("aria-label", "Passe à Loginail Plus");
    const k = P.choix, essai = essaiPossible(), periode = k === "an" ? "chaque année" : "chaque mois";
    const choix = (q, titre) => `<button class="pw-ch" role="radio" aria-checked="${k === q}" data-pro-choix="${q}"><small>${titre}</small><b>${esc(prix(q))}</b></button>`;
    /* 04/12 (R-34) : « sans engagement » seulement pour le mois ; à l'année on paie un an d'un coup.
       24/12 : le prix et le bouton ont leur place à eux en bas (.pw-pied, HORS de la liste qui défile) : ils ne peuvent plus rien cacher.
       La liste prend la hauteur qui reste ; petit téléphone : elle se serre, puis les petites phrases s'en vont. */
    const apres = k === "an" ? "soit 42,50 € par mois" : "le prix d’une pose, sans engagement";
    c.innerHTML = `<button class="pw-x" data-pro-ferme aria-label="Fermer">×</button><div class="pw-d"><div class="pw-vu"><h2>Passe à <em>Loginail Plus</em></h2>
      ${essai ? `<div class="pw-prix"><b>7 jours gratuits</b></div>` : ""}
      <div class="pw-inc">${INCLUS}</div></div>
      <p class="pw-pose">Le Planning, tes clientes et ta caisse restent gratuits.</p>
      <div class="pw-legal">${essai ? `7 jours gratuits pour un 1er abonnement, puis ${esc(prix(k))} ${parQuoi(k)}.` : `${esc(prix(k))} ${parQuoi(k)}.`} L’abonnement se renouvelle tout seul ${periode}, sauf si tu l’arrêtes au moins 24 h avant la fin de la période en cours, dans les réglages de ton iPhone (ton nom, puis Abonnements). Le paiement est prélevé sur ton compte Apple.<br><a data-a="lien3">Conditions</a> <a data-a="lien2">Confidentialité</a></div>
      <button class="pw-lien" data-pro-restaurer>Restaurer mes achats</button></div>
      <div class="pw-pied"><div class="pw-choix" role="radiogroup" aria-label="Au mois ou à l’année">${choix("mois", "Au mois")}${choix("an", `À l’année<span class="pw-eco">−15 %</span>`)}</div>
      <button class="pw-achat" data-pro-achat>${essai ? "Essayer 7 jours gratuits" : "M’abonner"}</button>
      <p class="pw-puis">${essai ? "Puis " : ""}${esc(prix(k))} ${parQuoi(k)}, ${apres}</p></div>`;
    if (neuf) { E.appendChild(c);
      const v = E.classList.contains("fe") ? null : E.querySelector(":scope>.voile");   /* le voile clair s'éclaircit avec elle ; ouverte par-dessus une fenêtre, il reste */
      c.__ferme = window.__tirable(v, c, { defile: () => c.querySelector(".pw-d"), part: () => c.classList.add("part"), enleve: () => { c.remove(); if (v) v.style.opacity = v.style.transition = ""; } });
      requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add("on"))); }
    c.querySelector(".pw-d").scrollTop = 0;
    if (NP() && !P.produits.mois) chargeProduit().then(p => { if (p && couche() && couche().querySelector("[data-pro-achat]")) ecranPro(true); });
  }
  /* 22/12 (D393) : le vrai logo, comme à l'ouverture (index.html, .ouv) */
  const LOGO_FINI = '<svg viewBox="-24 0 312 130" aria-hidden="true"><rect class="pil" x="0" y="5" width="225" height="120" rx="60"/><g class="ongle"><path class="bord" d="M172 21H215C254 21 282 42 282 65C282 88 254 109 215 109H172A44 44 0 0 1 172 21Z"/><path class="int" d="M172 28H213C247 28 274 47 274 65C274 83 247 102 213 102H172A37 37 0 0 1 172 28Z"/><path class="ref" d="M186 45C206 39 238 40 256 52"/></g></svg>';
  function ecranFini() {
    const c = couche(); if (!c) return; const enLigne = !!(S.site && S.site.en_ligne), aSite = !!(S.site || br().nom);
    /* en Ciel, le bleu exact de l'icône ; les autres couleurs d'appli prennent leur propre dégradé */
    let ciel = true; try { const acc = getComputedStyle(E).getPropertyValue("--v-acc").trim().toUpperCase(); ciel = !acc || acc === "#2F4C7A"; } catch (e) {}
    /* 3 cas. Avant, sans site : « Plus qu'une chose : mettre ton site en ligne » avec un bouton « C'est parti » qui fermait juste l'écran */
    const phrase = enLigne ? "Ton site est en ligne. Tes clientes peuvent réserver, les rappels SMS partent tout seuls."
      : `Les rappels SMS partent tout seuls.<br>Plus qu’une chose : ${aSite ? "mettre ton site en ligne" : "créer ton site"}.`;
    const bas = enLigne ? `<button class="pw-blanc m m3" data-pro-ferme>C’est parti</button>`
      : `<button class="pw-blanc m m3" data-pro-site>${aSite ? "Mettre mon site en ligne" : "Créer mon site"}</button><button class="pw-tard m m4" data-pro-ferme>Plus tard</button>`;
    c.setAttribute("aria-label", "Tu as Loginail Plus");
    c.innerHTML = `<div class="pw-fini${ciel ? " ciel" : ""}"><div class="pw-ciel" aria-hidden="true"></div>
      <div class="pw-haut"><div class="pw-logo">${LOGO_FINI}</div><h2 class="m m1">Tu as<br>Loginail Plus</h2><p class="m m2">${phrase}</p></div>
      <div class="pw-bas">${bas}</div></div>`;
    try { rendu(); } catch (e) {}
    const f = c.querySelector(".pw-fini"); if (!f) return;
    /* la couleur part du milieu du logo (mesuré, à l'échelle du faux téléphone sur ordinateur) */
    try { const r = f.querySelector(".pw-logo").getBoundingClientRect(), R = f.getBoundingClientRect(), z = R.width / f.offsetWidth || 1;
      f.style.setProperty("--ox", ((r.left + r.width / 2 - R.left) / z).toFixed(1) + "px"); f.style.setProperty("--oy", ((r.top + r.height / 2 - R.top) / z).toFixed(1) + "px"); } catch (e) {}
    /* le logo arrive éteint, puis s'allume : un court instant pour qu'on voie le geste */
    setTimeout(() => f.classList.add("on"), matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 320);
  }
  async function chargeProduit() {
    const np = NP(); if (!np || P.produits.mois) return P.produits.mois;
    try { const { products } = await np.getProducts({ productIdentifiers: [PRODUITS.mois, PRODUITS.an], productType: "subs" });
      (products || []).forEach(p => { if (p.identifier === PRODUITS.mois || p.productIdentifier === PRODUITS.mois) P.produits.mois = p; if (p.identifier === PRODUITS.an || p.productIdentifier === PRODUITS.an) P.produits.an = p; }); } catch (e) { console.error(e); }
    return P.produits.mois;
  }
  async function envoie(jws) {
    jws = (jws || []).filter(Boolean); if (!jws.length) return { actif: false };
    const { data, error } = await sb.functions.invoke("apple-abonnement", { body: { jws } });
    if (error) { let c = null; try { c = await error.context.json(); } catch (e) {} if (c && c.code) return c; throw error; }
    return data || {};
  }
  async function recus() {
    const np = NP(); if (!np) return [];
    try { const { purchases } = await np.getPurchases(); return (purchases || []).filter(p => estLoginail(p.productIdentifier) && p.jwsRepresentation).map(p => p.jwsRepresentation); } catch (e) { console.error(e); return []; }
  }

  /* ---------- les touchers ---------- */
  document.addEventListener("click", async e => {
    const t = e.target; if (!t.closest) return;
    const a = t.closest("[data-pro-choix],[data-pro-ouvre],[data-pro-ligne],[data-pro-ferme],[data-pro-achat],[data-pro-restaurer],[data-pro-gerer],[data-pro-site],[data-pro-sw]"); if (!a) return;
    e.stopPropagation(); e.preventDefault();
    if (a.hasAttribute("data-pro-choix")) { if (P.choix !== a.dataset.proChoix) { const d = couche() && couche().querySelector(".pw-d"), y = d ? d.scrollTop : 0; P.choix = a.dataset.proChoix; ecranPro(true); const d2 = couche() && couche().querySelector(".pw-d"); if (d2) d2.scrollTop = y; } return; }
    if (a.hasAttribute("data-pro-ouvre")) return ecranPro();
    if (a.hasAttribute("data-pro-ligne")) { if (!est()) return ecranPro(); return typeof feuilleSite === "function" && feuilleSite(); }
    if (a.hasAttribute("data-pro-ferme")) return fermePw();
    if (a.hasAttribute("data-pro-site")) { fermePw(); if (br().nom && typeof feuilleSite === "function") return feuilleSite(); S.onglet = "si"; return rendu(); }
    if (a.hasAttribute("data-pro-gerer")) {
      if (demo()) { ecrit("loginail-demo-pro", null); demoSite(); rendu(); return dit("Salon d’essai : retour en gratuit"); }
      const np = NP(); if (np) { try { await np.manageSubscriptions(); } catch (x) { dit("Ouvre Réglages › ton nom › Abonnements"); } return; }
      return dit("Ton abonnement se gère sur ton iPhone : Réglages › ton nom › Abonnements");
    }
    if (a.hasAttribute("data-pro-sw")) {
      if (!est() || P.occupe) return; const k = a.dataset.proSw, oui = !allume(k); P.occupe = true;
      try {
        if (k === "acompte") ecritBr(b => { b.regles = __reglesAcompte(regles(), oui); });
        else { const col = k === "rappel" ? "rappel_off" : "anniv_off";
          const { data, error } = await sb.from("profils").update({ [col]: !oui }).eq("id", S.user.id).select().single();
          if (error) { console.error(error); return dit("Oups, ça n’a pas marché. Réessaie."); }
          S.profil = data || Object.assign(S.profil || {}, { [col]: !oui }); }
        rendu(); dit(oui ? "C’est allumé ✓" : "C’est coupé");
      } finally { P.occupe = false; }
      return;
    }
    if (P.occupe) return;
    const np = NP();
    if (a.hasAttribute("data-pro-achat")) {
      if (demo()) { ecrit("loginail-demo-pro", "1"); demoSite(); return ecranFini(); }
      if (!np) return dit("Pour activer Loginail Plus, ouvre l’appli Loginail sur ton iPhone");
      const t0 = a.textContent; P.occupe = true; a.disabled = true; a.textContent = "Un instant…";
      try {
        let tr; try { tr = await np.purchaseProduct({ productIdentifier: PRODUITS[P.choix] || PRODUITS.mois, productType: "subs", appAccountToken: S.user.id }); }
        catch (x) { const m = String(x && (x.message || x)); if (/cancel/i.test(m)) return; if (/pending/i.test(m)) return dit("Achat en attente de validation"); throw x; }
        const r = await envoie([tr && tr.jwsRepresentation]);
        if (r.actif) { await lisLigne(); return ecranFini(); }
        if (r.code === "deja_utilise") return dit("Cet abonnement Apple sert déjà à un autre compte Loginail");
        return dit("L’achat n’est pas encore confirmé : touche « Restaurer mes achats » dans un instant");
      } catch (x) { oups(x); }
      finally { P.occupe = false; if (a.isConnected) { a.disabled = false; a.textContent = t0; } }
      return;
    }
    if (a.hasAttribute("data-pro-restaurer")) {
      if (demo()) return dit("Salon d’essai : aucun achat à retrouver");
      if (!np) return dit("Ouvre l’appli Loginail sur ton iPhone pour retrouver ton abonnement");
      const t0 = a.textContent; P.occupe = true; a.disabled = true; a.textContent = "Recherche…";
      try {
        try { await np.restorePurchases(); } catch (x) { console.error(x); }
        const j = await recus(); if (!j.length) return dit("Aucun abonnement trouvé sur ce compte Apple");
        const r = await envoie(j);
        if (r.actif) { await lisLigne(); return ecranFini(); }
        if (r.code === "deja_utilise") return dit("Cet abonnement Apple sert déjà à un autre compte Loginail");
        return dit("Ton abonnement Apple est arrêté");
      } catch (x) { oups(x); }
      finally { P.occupe = false; if (a.isConnected) { a.disabled = false; a.textContent = t0; } }
    }
  }, true);

  /* un renouvellement arrive pendant que l'appli est ouverte : on le passe au serveur */
  try { const np = NP(); if (np && np.addListener) np.addListener("transactionUpdated", t => { if (S.user && t && estLoginail(t.productIdentifier) && t.jwsRepresentation) envoie([t.jwsRepresentation]).then(() => lisLigne()).catch(() => {}); }); } catch (e) {}
  window.LP_PRO = { est, sait: () => demo() || !!P.sur, prix, essai: essaiPossible, ouvre: ecranPro, _ligne: l => { P.ligne = l; P.lu = P.charge = P.sur = true; } };   /* _ligne : pour les essais automatiques seulement */
})();
