/* ===== 02/12 (D187, Marie : « on doit les mettre dans "clientes" en haut, genre tu mets un logo liste d'attente », puis « Je garde C ») =====
   Maquette qui fait foi : maquettes/attente-pro-0212/clientes.html, téléphone « VERSION C ».
   1. Écran Clientes : un rond rose clair avec un sablier, à gauche des ronds du titre, et un petit chiffre rose
      (le nombre de clientes en attente à partir d'aujourd'hui). Personne en attente : le rond reste, sans chiffre.
   2. On le touche : l'écran « Liste d'attente » (‹ Clientes pour revenir), rangé par jour ; chaque cliente avec sa prestation,
      l'étiquette « par le site » ou « ajoutée par toi », et Message (SMS « une place s'est libérée »), Appeler,
      Instagram (ses messages privés, si son Instagram est dans sa fiche) — 02/12, Marie : « A · petits ronds », couleur de l'appli + verre (D186).
   3. « Mettre en liste d’attente » : une feuille avec la cliente (choisie dans le carnet), un ou plusieurs jours
      (les jours complets marqués « complet »), la prestation ; « Mettre en attente » grisé tant qu'il manque quelque chose.
      Une ligne par jour choisi dans liste_attente (origine « pro », cliente_id) : serveur/sql/49-attente-pro.sql.
      Les clientes ajoutées par la pro sont prévenues par SMS quand une place se libère (fonction « attente », abonnement D140),
      17/12 (D320) : SEULEMENT si l'interrupteur « Les prévenir automatiquement » est allumé (attente-accueil.js) ; sinon l'Accueil propose.
   17/12 (D320) : « Dès qu'une place se libère · N'importe quel jour » au-dessus des jours : une seule ligne, jour vide sur le serveur (sql/73).
   La liste elle-même est lue par modules/attente.js (pastille de l'Agenda, carte de l'Accueil) : window.__att.
   RGPD : prénom, téléphone, e-mail seulement ; tout s'efface quand le jour est passé (comme avant). ===== */
/* 05/12 (Marie, D211) : « Mettre en attente » = la cliente → la prestation → le ou les jours. La cliente : 3 proposées au plus,
   venues il y a 3 à 5 semaines sans rendez-vous à venir ; les autres se replient une fois choisie. La prestation : une ligne
   « Choisir la prestation ⌄ » dont la liste s'ouvre VERS LE HAUT. Les jours « complet » se calculent avec SA durée.
   Maquette qui fait foi : maquettes/attente-ordre-0512/. */
(function () {
  const A = window.__att; if (!A || typeof VUES === "undefined") return;
  const st = document.createElement("style");
  st.textContent = `
#E .v-ronds .at-rond{position:relative;background:var(--v-rose,#FBEAEE);color:var(--v-acc,#B5475E);box-shadow:none}
#E .at-rond i{position:absolute;top:-7px;right:-8px;font-style:normal;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;border-radius:999px;background:var(--v-acc,#B5475E);color:#fff;font:600 10.5px/14px Jost,sans-serif;text-align:center;border:2px solid var(--v-fond,#F7F2EE);animation:atPop .3s cubic-bezier(.2,.8,.2,1)}
@keyframes atPop{from{transform:scale(.4);opacity:0}}
.at-ecran.at-in{animation:atIn .28s cubic-bezier(.2,.8,.2,1)}.at-ecran.at-out{animation:atOut .24s cubic-bezier(.2,.8,.2,1)}
@keyframes atIn{from{transform:translateX(28px);opacity:0}}@keyframes atOut{from{transform:translateX(-28px);opacity:0}}
.at-ret{border:0;background:none;color:var(--v-doux,#776D64);font:400 15px Jost,sans-serif;padding:6px 0;margin:-6px 0 2px;cursor:pointer;-webkit-tap-highlight-color:transparent}.at-ret:active{opacity:.5}
.at-ecran .tete{margin-bottom:16px}
.at-ecran .at-carte{margin-top:0}
.at-badge{font:400 10.5px Jost,sans-serif;padding:3px 8px;border-radius:999px;background:#F3EEEA;color:var(--v-doux,#776D64);white-space:nowrap;flex:none}.at-badge.moi{background:var(--v-rose,#FBEAEE);color:var(--v-acc,#B5475E)}
/* 02/12 soir (Marie : « c'est pas beau, on peut faire mieux », puis « B · teinté ») : sobre, façon iPhone d'aujourd'hui, sans dégradé ni ombre.
   Un seul bouton plein par écran (« Mettre en attente » dans la feuille) ; le reste en rose pâle, comme les ronds des prénoms. */
.at-gros{width:100%;height:50px;border:0;border-radius:14px;background:var(--v-acc,#B5475E);color:#fff;font:500 16px Jost,sans-serif;cursor:pointer;margin-top:10px;
  display:flex;align-items:center;justify-content:center;gap:8px;transition:transform .12s cubic-bezier(.23,1,.32,1),opacity .12s;-webkit-tap-highlight-color:transparent}
.at-gros:active{transform:scale(.98);opacity:.8}.at-gros[disabled]{opacity:.35;pointer-events:none}
.vue .at-gros{background:color-mix(in srgb,var(--v-acc,#B5475E) 12%,#fff);color:var(--v-acc,#B5475E)}
.vue .at-gros::before{content:"+";font:300 24px/1 Jost,sans-serif;margin-top:-2px}
/* Message, Appeler, Instagram : réunis dans une petite pilule rose pâle, à droite de la cliente */
.at-ronds{display:flex;flex:none;padding:2px;border-radius:99px;background:color-mix(in srgb,var(--v-acc,#B5475E) 10%,#fff)}
.at-rv{width:36px;height:34px;border-radius:99px;display:grid;place-items:center;color:var(--v-acc,#B5475E);text-decoration:none;transition:background .12s;-webkit-tap-highlight-color:transparent}
.at-rv:active{background:color-mix(in srgb,var(--v-acc,#B5475E) 22%,#fff)}.at-rv svg{width:17px;height:17px}
.at-tx .at-badge{display:inline-block;margin-top:4px}
@media (max-width:350px){.at-rv{width:32px}}
/* les cartes de la liste, en verre comme celles de Clientes (D186, modules/boutons-verre.js) */
html body #E .vue .at-ecran .at-carte{background:rgba(255,255,255,.58);border:1px solid rgba(255,255,255,.8);box-shadow:inset 0 1px 0 #fff,0 6px 20px color-mix(in srgb,var(--v-acc,#B5475E) 7%,transparent)}
.at-vide{text-align:center;color:var(--v-doux,#776D64);font-size:12.5px;line-height:1.5;margin:16px 10px 0}.at-vide b{display:block;color:var(--v-fonce,#2A1B1E);font-weight:500;font-size:14px;margin-bottom:2px}
.at-f .lab2{margin:14px 2px 8px}
.at-f .at-pr-t{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}.at-f .at-pr-t b{font-weight:500}.at-f .at-pr-t>span:last-child{white-space:nowrap;color:var(--n9-gris,#7A8699)}
.at-f .cherche{margin:0 0 8px}
.at-cl{background:#fff;border-radius:18px;padding:2px 14px}
.at-ch{display:flex;align-items:center;gap:11px;padding:10px 0;border-bottom:1px solid rgba(30,28,27,.08);cursor:pointer;-webkit-tap-highlight-color:transparent;width:100%;border-left:0;border-right:0;border-top:0;background:none;font:inherit;color:inherit;text-align:left}.at-ch:last-child{border-bottom:0}
.at-ch .at-av{transition:background .15s,color .15s}.at-ch.on .at-av{background:var(--v-acc,#B5475E);color:#fff}.at-ch[disabled]{opacity:.45;cursor:default}
.at-ch .ok{margin-left:auto;color:var(--v-acc,#B5475E);font-size:16px;opacity:0;transition:opacity .15s}.at-ch.on .ok{opacity:1}
.at-cl:empty{display:none}.at-cl .rien{padding:12px 0;font-size:13px;color:var(--v-doux,#776D64)}
.at-cl .rien.tvd{text-align:left!important;padding:0 2px 6px!important}   /* 17/12 : « Tu voulais dire ? » à gauche, comme Clientèle et Nouveau rendez-vous */
.at-sem{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px}
.at-sj{background:#fff;border:0;border-radius:14px;padding:7px 0 6px;font:400 11px Jost,sans-serif;color:var(--v-doux,#776D64);cursor:pointer;transition:background .15s,color .15s,transform .12s;-webkit-tap-highlight-color:transparent;line-height:1.25}
.at-sj b{display:block;font:500 16px Jost,sans-serif;color:var(--v-fonce,#2A1B1E)}.at-sj:active{transform:scale(.94)}
.at-sj small{display:block;font-size:9px;color:var(--v-acc,#B5475E);height:11px}
.at-sj.on{background:var(--v-acc,#B5475E);color:#fff}.at-sj.on b{color:#fff}.at-sj.on small{color:#fff;opacity:.85}
.at-f .btn[disabled]{opacity:.35;pointer-events:none}
.at-f .at-note{justify-content:center;text-align:center;margin-top:10px}
.at-mn{position:relative}.at-mb{display:flex;align-items:center;gap:10px;width:100%;min-height:54px;padding:10px 14px 10px 16px;border:0;border-radius:18px;background:#fff;font:inherit;color:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s ease-out}.at-mb:active{transform:scale(.98)}.at-mb .at-tx{flex:1;min-width:0}.at-mb b{display:block;font-weight:500;font-size:15.5px;line-height:1.25;color:var(--v-doux,#776D64)}.at-mn.choisi .at-mb b{color:var(--v-fonce,#2A1B1E)}.at-mb .at-tx>span{display:block;font-size:12.5px;color:var(--v-doux,#776D64)}.at-mb .at-tx>span:empty{display:none}.at-mb .at-fl{flex:none;color:var(--v-acc,#B5475E);transition:transform .28s cubic-bezier(.2,.8,.2,1)}.at-mn.ouvert .at-fl{transform:rotate(180deg)}.at-bu{position:absolute;left:0;right:0;bottom:calc(100% + 6px);z-index:5;max-height:300px;overflow:auto;padding:4px 14px;border-radius:18px;background:#fff;box-shadow:0 14px 40px rgba(28,20,24,.18),0 0 0 1px rgba(30,28,27,.05);transform-origin:50% 100%;transform:scale(.92) translateY(6px);opacity:0;pointer-events:none;transition:transform .26s cubic-bezier(.2,.8,.2,1),opacity .18s}.at-mn.ouvert .at-bu{transform:none;opacity:1;pointer-events:auto}.at-mn.bas .at-bu{bottom:auto;top:calc(100% + 6px);transform-origin:50% 0;transform:scale(.92) translateY(-6px)}.at-mn.bas.ouvert .at-bu{transform:none}.at-bo{display:flex;align-items:center;gap:10px;width:100%;padding:10px 0;border:0;border-bottom:1px solid rgba(30,28,27,.08);background:none;font:inherit;color:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}.at-bo:last-child{border-bottom:0}.at-bo:active{opacity:.6}.at-bo .at-tx{flex:1;min-width:0}.at-bo b{display:block;font-weight:500;font-size:15px}.at-bo .at-tx span{display:block;font-size:12.5px;color:var(--v-doux,#776D64)}.at-bo .ok{color:var(--v-acc,#B5475E);opacity:0}.at-bo.on .ok{opacity:1}.at-bo.on b{color:var(--v-acc,#B5475E)}@media (prefers-reduced-motion:reduce){.at-bu,.at-mb .at-fl{transition:opacity .15s}}.at-ch{max-height:70px;overflow:hidden;transition:max-height .32s cubic-bezier(.2,.8,.2,1),opacity .22s,padding .32s cubic-bezier(.2,.8,.2,1)}.at-cl.choisi .at-ch:not(.on){max-height:0;padding:0;opacity:0;border-bottom-width:0}.at-cl.choisi .at-ch.on{border-bottom:0}
/* 17/12 (D320) : la grande case « Dès qu'une place se libère » */
#E .fc .at-tous{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;margin:0 0 10px;padding:14px 16px;border:0;border-radius:16px;background:#fff;color:var(--v-fonce,#1F2B40);font:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .15s,color .15s,transform .12s}
#E .fc .at-tous:active{transform:scale(.98)}
#E .fc .at-tous-tx{flex:1;min-width:0}#E .fc .at-tous b{display:block;font:500 16px/1.25 Jost,sans-serif}#E .fc .at-tous small{display:block;font:400 13px/1.3 Jost,sans-serif;color:var(--v-doux,#6E7A8E);margin-top:2px}
#E .fc .at-tous-ok{width:24px;height:24px;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(31,43,64,.25);flex:none;display:grid;place-items:center}
#E .fc .at-tous[aria-pressed="true"]{background:var(--v-acc,#2F4C7A);color:#fff}
#E .fc .at-tous[aria-pressed="true"] small{color:rgba(255,255,255,.75)}
#E .fc .at-tous[aria-pressed="true"] .at-tous-ok{box-shadow:none;background:#fff}
#E .fc .at-tous[aria-pressed="true"] .at-tous-ok::after{content:"";width:6px;height:11px;border:solid var(--v-acc,#2F4C7A);border-width:0 2px 2px 0;transform:translateY(-1px) rotate(45deg)}
#E .fc .at-ou{font:400 13px Jost,sans-serif;color:var(--v-doux,#6E7A8E);margin:2px 2px 8px}
#E .fc .at-sem{transition:opacity .2s}#E .fc .at-sem.at-eteint{opacity:.4}
@media (prefers-reduced-motion:reduce){#E .fc .at-tous,#E .fc .at-sem{transition:none}}
@media (prefers-reduced-motion:reduce){.at-ecran.at-in,.at-ecran.at-out,#E .at-rond i{animation:none}.at-gros,.at-rv,.at-sj,}`;
  document.head.appendChild(st);

  const SAB = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12M6 21h12M7 3v3.5a5 5 0 0 0 2.2 4.1L12 12l2.8-1.4A5 5 0 0 0 17 6.5V3M7 21v-3.5a5 5 0 0 1 2.2-4.1L12 12l2.8 1.4a5 5 0 0 1 2.2 4.1V21"/></svg>';
  const TEL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>';
  const SMS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  const IG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/></svg>';
  const ymd = A.ymd, num = t => String(t || "").replace(/[^\d+]/g, ""), chiffres = t => String(t || "").replace(/\D/g, "");
  const deDate = s => { const [a, m, d] = s.split("-").map(Number); return new Date(a, m - 1, d); };
  const COURTS = ["lun", "mar", "mer", "jeu", "ven", "sam", "dim"];
  const nomJour = d => `${JOURS[(d.getDay() + 6) % 7]} ${d.getDate()} ${MOIS[d.getMonth()]}`;
  const cliDe = a => a.cliente_id && (S.clientes || []).find(c => c.id === a.cliente_id);
  const nomDe = a => { const c = cliDe(a); return c ? nomCli(c) : (a.prenom || ""); };
  const qui = a => a.cliente_id || chiffres(a.telephone) || a.id;
  const combien = () => new Set(A.liste().map(qui)).size;   /* des personnes, pas des lignes : Léa sur 2 jours = 1 cliente */
  const pluriel = n => n + " personne" + (n > 1 ? "s" : "");

  /* ---------- 1. le rond sablier dans le titre de Clientes ---------- */
  let VU = false, anim = "";
  /* 18/12 (Marie : « Le numéro 1, dans Clientèle, les clientes qui sont en attente d'une place, le 1, il est pas beau, ça fait bizarre ») :
     plus de petit chiffre collé sur le sablier. Comme Apple (pas de pastille sur un bouton du haut, seulement sur l'icône et la barre du bas) :
     le nombre est déjà écrit en clair sur l'Accueil (« En attente · 2 clientes », attente-accueil.js) et dans la liste ; il reste lu par VoiceOver.
     (Le chiffre du sablier ne comptait pas comme l'Accueil : 5 ici, 2 là-bas.) */
  const rond = () => { const n = combien();
    return `<button class="v-rondb at-rond" data-atp="voir" aria-label="Liste d’attente : ${n ? pluriel(n) + " en attente" : "personne en attente"}">${SAB}</button>`; };
  const cl0 = VUES.cl;
  VUES.cl = () => { A.charge(); if (VU) return ecran();
    let h = cl0(); const r = rond();
    if (h.includes('<div class="v-ronds">')) h = h.replace('<div class="v-ronds">', '<div class="v-ronds">' + r);
    else { const i = h.indexOf("</h1></div>"); if (i >= 0) h = h.slice(0, i + 11) + `<div class="v-ronds">${r}</div>` + h.slice(i + 11); }
    if (anim === "out") { anim = ""; h = `<div class="at-ecran at-out">${h}</div>`; }
    return h; };

  /* ---------- 1 bis. 03/12 (Marie : « en attente ce jour-là, je le veux pas là, un sablier en rond à droite ; là ça baisse le calendrier ») ----------
     Agenda : la pastille sous les jours (modules/attente.js) devient le même rond sablier, à gauche des ronds du haut,
     avec le nombre de clientes en attente CE jour-là. On le touche : la fiche du jour (data-at="voir", attente.js). */
  /* 11/12 (Marie : « les clientes qui sont en attente d'une place, je veux plus qu'elles soient là où il y a le planning ; je veux qu'elles soient que en haut de clientèle ») :
     plus de sablier ni de pastille d'attente dans le Planning ; la liste d'attente reste en haut de Clientèle (rond sablier, 1). */
  const ag0 = VUES.ag;
  VUES.ag = () => { const h = ag0(); return h.replace(/<button class="at-pil"[\s\S]*?<\/button>/, ""); };

  /* ---------- 2. l'écran « Liste d'attente » ---------- */
  function ecran() {
    const L = A.liste(), n = combien(), salon = (S.profil && S.profil.nom_salon) || "votre prothésiste";
    const jours = [...new Set(L.map(a => a.jour))].sort();
    const bloc = a => { const t = num(a.telephone), d = deDate(a.jour), nom = nomDe(a), moi = a.origine === "pro";
      const txt = encodeURIComponent(`Bonjour ${String(a.prenom || nom).trim().split(" ")[0]}, c’est ${salon}. Une place s’est libérée ${nomJour(d).toLowerCase()} pour votre ${(a.presta || "rendez-vous").toLowerCase()}. Cela vous intéresse ?`);
      const c = cliDe(a), ig = c && typeof igPropre === "function" ? igPropre(c.instagram) : "";
      const badge = `<span class="at-badge${moi ? " moi" : ""}">${moi ? "ajoutée par toi" : "par le site"}</span>`;
      const liens = [t && [`sms:${t}?&body=${txt}`, SMS, "Message", "Lui proposer la place par SMS"], t && [`tel:${t}`, TEL, "Appeler", "L’appeler"],
        ig && [`https://ig.me/m/${encodeURIComponent(ig)}`, IG, "Instagram", "Lui écrire sur Instagram"]].filter(Boolean);
      const av = `<div class="at-av">${esc((nom || "?").replace(/^@+/, "").trim().charAt(0).toUpperCase())}</div>`;
      return `<div class="at-p"><div class="at-l">${av}<div class="at-tx"><b>${esc(nom)}</b><span>${esc(a.presta || "Une prestation")}</span>${badge}</div>`
        + `<div class="at-ronds">${liens.map(l => `<a class="at-rv" href="${l[0]}"${l[2] === "Instagram" ? ' target="_blank" rel="noopener"' : ""} aria-label="${l[3]}">${l[1]}</a>`).join("")}</div></div></div>`; };
    const cls = "vue-at at-ecran" + (anim === "in" ? " at-in" : ""); anim = "";
    return `<div class="${cls}"><button class="at-ret" data-atp="retour">‹ Clientes</button>`
      + tete("Liste d’attente", n ? pluriel(n) + " en attente" : "Personne en attente")
      + `<button class="at-gros" data-atp="ajout">Mettre en liste d’attente</button>`
      + jours.map(j => `<div class="k">${esc(nomJour(deDate(j)))}</div><div class="at-carte">${L.filter(a => a.jour === j).map(bloc).join("")}</div>`).join("")
      + `<p class="at-vide">${L.length ? "" : "<b>Personne n’attend pour l’instant.</b>"}Les clientes de ton site s’inscrivent toutes seules quand un jour est complet. Celles qui t’appellent ou t’écrivent, tu les ajoutes ici.</p></div>`;
  }
  const montre = (vu) => { VU = vu; anim = vu ? "in" : "out"; rendu();
    const v = E.querySelector('.vue[data-p="cl"]'); if (v) v.scrollTop = 0; window.scrollTo(0, 0); };

  /* ---------- 3. la feuille « Mettre en liste d’attente » ---------- */
  const F = { c: null, j: new Set(), p: null, q: "" };
  const hor = j => { const h = (S.site && S.site.donnees && S.site.donnees.horaires) || (typeof brouillon === "function" && (brouillon() || {}).horaires) || null;
    if (!Array.isArray(h) || h.length !== 7) return { d: "09:00", f: "19:00" }; return h[(j.getDay() + 6) % 7]; };
  const mn = t => { const m = /^(\d{1,2}):(\d{2})/.exec(String(t || "")); return m ? +m[1] * 60 + +m[2] : null; };
  /* complet = plus aucun trou assez long pour la plus courte de ses prestations (ou la journée fermée / au maximum) */
  const complet = (j, h, dch) => { if (typeof window.__jourComplet === "function" && window.__jourComplet(j)) return true;
    /* 14/12 PAUSE SOUPLE (pause-souple.js) : la pause de CE jour, elle peut bouger d'1 h */ if (window.PS) h = PS.h(h, j);
    let a = mn(h.d) ?? 540; const b = mn(h.f) ?? 1140, pd = mn(h.pd), pf = mn(h.pf);
    if (memeJour(j, new Date())) { const n = new Date(); a = Math.max(a, n.getHours() * 60 + n.getMinutes()); }
    const pris = [...new Map([...(S.rdv || []), ...(S.tous || [])].map(r => [r.id, r])).values()]
      .filter(r => r.statut !== "annule" && memeJour(new Date(r.debut), j)).map(r => { const d = new Date(r.debut), f = new Date(r.fin); return [d.getHours() * 60 + d.getMinutes(), memeJour(f, j) ? f.getHours() * 60 + f.getMinutes() : 1440]; });
    if (pd != null && pf != null && pf > pd) pris.push([pd, pf]);
    pris.sort((x, y) => x[0] - y[0]);
    const duree = dch || Math.min(...prestasDispo().map(p => +p.duree || 60), 60) || 30;
    let t = a, trou = 0; for (const [d, f] of pris) { if (d > t) trou = Math.max(trou, Math.min(d, b) - t); t = Math.max(t, f); if (t >= b) break; }
    if (t < b) trou = Math.max(trou, b - t);
    return trou < duree; };
  const lesJours = () => { const out = [], auj = new Date(); auj.setHours(12, 0, 0, 0);
    for (let k = 0; k < 60 && out.length < 12; k++) { const j = plusJours(auj, k), h = hor(j); if (!h) continue; out.push({ j, cle: ymd(j), plein: complet(j, h, F.p != null && prestasDispo()[F.p] ? +prestasDispo()[F.p].duree || 60 : 0) }); }
    return out; };
  const avecNum = c => chiffres(c.telephone).length >= 10;
  const listeCli = () => { const plat = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    const q = plat(F.q.trim()).replace(/^@+/, ""); let L = (S.clientes || []).slice();
    if (q) L = L.filter(c => plat(nomCli(c)).includes(q) || (/\d/.test(q) && chiffres(c.telephone).includes(chiffres(q))));
    else { const V = S.vis || {}, now = Date.now(), sem = d => (now - +new Date(d)) / (7 * 864e5);
      L = L.filter(c => { const v = V[c.id]; if (!v || !v.der || v.proch || !avecNum(c)) return false; const w = sem(v.der); return w >= 3 && w <= 5; })
        .sort((x, y) => V[x.id].der.localeCompare(V[y.id].der)); }
    const choisie = F.c && (S.clientes || []).find(c => c.id === F.c);
    L = L.slice(0, 3); if (choisie && !L.includes(choisie)) L.unshift(choisie);
    /* 17/12 (Marie : « Markolaine » au lieu de « Marjolaine ») : personne → « Tu voulais dire ? » + les fiches presque pareilles (app2.js presque) */
    let tvd = ""; if (!L.length && q && typeof presque === "function") { L = presque(F.q, S.clientes); if (L.length) tvd = `<div class="rien tvd">Tu voulais dire ?</div>`; }
    if (!L.length) return q ? `<div class="rien">Personne avec ce nom.</div>` : "";
    const venue = c => { const v = (S.vis || {})[c.id]; if (q || !v || !v.der) return c.telephone; const w = Math.round((Date.now() - +new Date(v.der)) / (7 * 864e5)); return `Dernière visite il y a ${w} semaines`; };
    return tvd + L.map(c => `<button class="at-ch${F.c === c.id ? " on" : ""}" data-atc="${esc(c.id)}"${avecNum(c) ? "" : " disabled"}><div class="at-av">${esc((String(c.prenom || "").replace(/^@+/, "") || "?")[0].toUpperCase())}</div><div class="at-tx"><b>${esc(nomCli(c))}</b><span>${esc(avecNum(c) ? venue(c) : "Pas de numéro : ajoute-le dans sa fiche")}</span></div><span class="ok">✓</span></button>`).join(""); };
  const verif = () => { const b = E.querySelector('.fc [data-atp="ok"]'); if (b) b.disabled = !(F.c && (F.j.size || F.tous) && F.p != null); };
  const dureeTx = m => duree(+m || 60);
  const prixTx = p => p.prix != null ? ', ' + euros(p.prix) : '';
  const FLC = '<svg class="at-fl" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  /* 06/12 (Marie : « le choix de la prestation ça va pas ») : plus de liste qui s'ouvre vers le haut (elle passait sous le titre, illisible).
     La même grille que la fiche « Nouveau rendez-vous » (D223) : 2 colonnes, une case par prestation ; choisie → « Prestation : … » + « Changer ».
     Une seule prestation : choisie toute seule. */
  const prestaHtml = () => { const P = prestasDispo();
    if (!P.length) return `<div class="lab2">La prestation</div><div class="nr-grille"><button type="button" class="nr-case large${F.p === -1 ? " on" : ""}" data-atpr="-1">Un rendez-vous</button></div>`;
    const q = F.p != null ? P[F.p] : null;
    if (q && !F.pO) return `<div class="lab2 at-pr-t nr-ap"><span>Prestation : <b>${esc(q.nom)}</b></span><span>${esc(dureeTx(q.duree) + prixTx(q))}${P.length > 1 ? '<button type="button" class="nr-lien" data-atpc>Changer</button>' : ""}</span></div>`;
    return `<div class="lab2">La prestation</div><div class="nr-grille${F.pO ? " nr-ap" : ""}">${P.map((p, i) => `<button type="button" class="nr-case${F.p === i ? " on" : ""}${i === P.length - 1 && P.length % 2 === 1 ? " large" : ""}" data-atpr="${i}" aria-pressed="${F.p === i}">${esc(p.nom)}</button>`).join("")}</div>`; };
  const redessinePresta = () => { const z = E.querySelector(".fc .at-pr"); if (z) z.innerHTML = prestaHtml(); };
  function feuille() {
    F.c = null; F.j = new Set(); F.q = ""; F.pO = false; F.tous = false;
    const P = prestasDispo(); F.p = P.length === 1 ? 0 : null;
    ouvre(`<div class="at-f"><h3>Mettre en attente</h3>
      <div class="lab2">La cliente</div>
      <label class="cherche">${I.lo}<input id="atp-q" type="search" placeholder="Rechercher un nom" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="search" style="border:0;background:none;font:inherit;font-size:16px;flex:1;outline:none;min-width:0"></label>
      <div class="at-cl">${listeCli()}</div>
      <div class="nr at-pr">${prestaHtml()}</div>
      <div class="lab2">Le ou les jours</div>
      <button type="button" class="at-tous" data-attous aria-pressed="false"><span class="at-tous-tx"><b>Dès qu’une place se libère</b><small>N’importe quel jour</small></span><span class="at-tous-ok" aria-hidden="true"></span></button>
      <div class="at-ou">ou des jours précis</div>
      <div class="at-sem">${lesJours().map(x => `<button class="at-sj" data-atj="${x.cle}" aria-pressed="false" aria-label="${esc(nomJour(x.j))}${x.plein ? ", complet" : ""}">${COURTS[(x.j.getDay() + 6) % 7]}<b>${x.j.getDate()}</b><small>${x.plein ? "complet" : ""}</small></button>`).join("")}</div>
      <button class="at-gros" data-atp="ok" disabled style="margin-top:18px">Mettre en attente</button>
      <p class="at-note">${esc(window.__attAuto ? window.__attAuto.note() : "Rien ne part tout seul : quand une place se libère, l’Accueil te le dit et c’est toi qui choisis de la prévenir.")}</p></div>`);
  }
  let envoi = false;
  async function enregistre() {
    if (envoi) return; const c = (S.clientes || []).find(x => x.id === F.c); if (!c || !(F.j.size || F.tous) || F.p == null) return;
    const P = prestasDispo(), p = P[F.p] || { nom: "Rendez-vous", duree: 60 };
    const deja = new Set(A.liste().filter(a => a.cliente_id === c.id || chiffres(a.telephone) === chiffres(c.telephone)).map(a => a.jour));
    const jours = (F.tous ? ["tous"] : [...F.j].sort()).filter(j => !deja.has(j));
    const prenom = String(c.prenom || "").replace(/^@+/, "").trim() || nomCli(c);
    if (!jours.length) { ferme(); dit(F.tous ? `${prenom} attend déjà une place` : `${prenom} attend déjà ce${F.j.size > 1 ? "s" : ""} jour${F.j.size > 1 ? "s" : ""}-là`); return; }
    envoi = true; const b = E.querySelector('.fc [data-atp="ok"]'); if (b) { b.disabled = true; b.textContent = "Un instant…"; }
    try {
      const lignes = jours.map(j => ({ pro_id: S.user.id, jour: j === "tous" ? null : j, prenom: prenom.slice(0, 60), telephone: String(c.telephone).slice(0, 30), email: c.email || null,
        presta: String(p.nom || "").slice(0, 120), duree: +p.duree || 60, origine: "pro", cliente_id: c.id }));
      const { error } = await sb.from("liste_attente").insert(lignes);
      if (error) { console.error(error); if (b) { b.disabled = false; b.textContent = "Mettre en attente"; }
        return dit(/origine|cliente_id|policy|row-level|column|null value|not-null/i.test(error.message || "") ? "Pas encore possible : la liste d’attente se met à jour" : "Oups, ça n’a pas marché. Réessaie."); }
      ferme(); dit(`${prenom} est en attente`);
      await A.charge(true); rendu();
    } catch (e) { oups(e); if (b) { b.disabled = false; b.textContent = "Mettre en attente"; } }
    finally { envoi = false; }
  }

  /* ---------- les touchers ---------- */
  document.addEventListener("click", e => { const t = e.target; if (!t.closest) return;
    const go = t.closest("[data-go]"); if (go && VU) { VU = false; anim = ""; return; }   /* on retouche un onglet : on revient à la racine */
    const tt = t.closest("[data-attous]"), a = t.closest("[data-atp]"), c = t.closest("[data-atc]"), j = t.closest("[data-atj]"), p = t.closest("[data-atpr]"), pc = t.closest("[data-atpc]");
    if (!tt && !a && !c && !j && !p && !pc) return; e.stopPropagation(); e.preventDefault();
    /* 17/12 (D320) : « Dès qu'une place se libère » efface les jours choisis ; toucher un jour l'enlève */
    const semEteinte = v => { const sem = E.querySelector(".fc .at-sem"); if (sem) sem.classList.toggle("at-eteint", v); };
    if (tt) { F.tous = !F.tous; tt.setAttribute("aria-pressed", F.tous);
      if (F.tous) { F.j.clear(); E.querySelectorAll(".fc .at-sj.on").forEach(x => { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); }); }
      semEteinte(F.tous); return verif(); }
    if (j && F.tous) { F.tous = false; const b0 = E.querySelector(".fc [data-attous]"); if (b0) b0.setAttribute("aria-pressed", "false"); semEteinte(false); }
    if (pc) { F.pO = true; redessinePresta(); return; }
    if (c) { if (c.disabled) return; F.c = F.c === c.dataset.atc ? null : c.dataset.atc; E.querySelectorAll(".fc .at-ch").forEach(x => x.classList.toggle("on", x.dataset.atc === F.c)); const cl = E.querySelector(".fc .at-cl"); if (cl) { let z = cl.parentElement; while (z && z !== document.body && getComputedStyle(z).overflowY === "visible") z = z.parentElement; if (z && z !== document.body && !z.style.minHeight) z.style.minHeight = z.getBoundingClientRect().height + "px"; cl.classList.toggle("choisi", !!F.c); } return verif(); }
    if (j) { const k = j.dataset.atj; F.j.has(k) ? F.j.delete(k) : F.j.add(k); j.classList.toggle("on", F.j.has(k)); j.setAttribute("aria-pressed", F.j.has(k)); return verif(); }
    if (p) { F.p = +p.dataset.atpr; F.pO = false; redessinePresta();
      const L = lesJours(); E.querySelectorAll(".fc .at-sj").forEach(b => { const x = L.find(y => y.cle === b.dataset.atj); if (!x) return; const sm = b.querySelector("small"), t = x.plein ? "complet" : ""; if (sm && sm.textContent !== t) { sm.textContent = t; sm.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 }); } });
      return verif(); }
    const k = a.dataset.atp;
    if (k === "voir") { montre(true); A.charge(true); }
    else if (k === "retour") montre(false);
    else if (k === "ajout") feuille();
    else if (k === "ok") enregistre();
  }, true);
  document.addEventListener("click", e => { const t = e.target; if (!t.closest) return; const m = t.closest("[data-atmn]"), mn = E.querySelector(".fc .at-mn"); if (!mn) return;
    if (m) { e.stopPropagation(); e.preventDefault(); const o = !mn.classList.contains("ouvert"); if (o) { const bu = mn.querySelector(".at-bu"), t0 = performance.now(); const place = () => { let z = mn.parentElement; while (z && z !== document.body && getComputedStyle(z).overflowY === "visible") z = z.parentElement; const zr = (z || document.body).getBoundingClientRect(), r = m.getBoundingClientRect(), haut = r.top - Math.max(zr.top, 0) - 12, bas = Math.min(zr.bottom, innerHeight) - r.bottom - 12; const enBas = haut < 160 && bas > haut; mn.classList.toggle("bas", enBas); bu.style.maxHeight = Math.max(120, Math.min(320, enBas ? bas : haut)) + "px"; if (mn.classList.contains("ouvert") && performance.now() - t0 < 700) requestAnimationFrame(place); }; place(); } mn.classList.toggle("ouvert", o); m.setAttribute("aria-expanded", o); return; }
    if (!t.closest(".at-bu")) mn.classList.remove("ouvert"); }, true);
  document.addEventListener("input", e => { if (e.target.id !== "atp-q") return; F.q = e.target.value; const z = E.querySelector(".fc .at-cl"); if (z) z.innerHTML = listeCli(); });
  window.__attPro = { ecranOuvert: () => VU };   /* pour les essais */
})();
