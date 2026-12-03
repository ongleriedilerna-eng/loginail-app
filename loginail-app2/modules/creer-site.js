/* ===== 27/11 (Marie, D128 : « Oui, celui-là ») : créer son site DANS l'appli =====
   Maquette qui fait foi : maquettes/creer-dans-appli-2611/v2.html (sans étiquettes de style ni promesses).
   1 · « Mon site » tant qu'elle n'a pas de site = tout l'écran : « Ton site, prêt en 1 minute », un vrai petit iPhone avec un vrai site Loginail
       qui change de style tout seul (Girly, Dark, Chic), une « Nouvelle réservation » qui tombe, un seul bouton « Créer mon site ✦ ».
   2 · L'Accueil, tant qu'elle n'a pas de site : la carte « ÉTAPE 1 · Ton site t'attend » tout en haut, qui emmène dans Mon site.
   3 · « Créer mon site » : la création de loginail.fr EN PLEIN ÉCRAN (barre du bas cachée) : « Un lien suffit » (Google Maps, Planity, Booksy, son site,
       ou « je le remplis moi-même »), le site qui se fabrique avec les charms, puis Personnaliser. À la fin, Personnaliser renvoie le site ici
       (appli-pont.html?p=creer, perso-vrai.js) et on le range comme après l'e-mail (rangeBrouillonOublie : salon, prestations, horaires, adresse du site).
   La 1re ouverture « le lien avant le compte » (premiere-ouverture.html) viendra avec l'inscription dans l'appli (abonnement Apple). */
(function () {
  const LOC = /^https?:$/.test(location.protocol) && location.hostname !== "app.loginail.fr";
  const SITE = LOC ? "../" : "https://loginail.fr/", SITEO = LOC ? location.origin : "https://loginail.fr";
  const L = "https://loginail.fr/loginail-site/";
  const sansSite = () => !!(S.user && !S.site);

  /* ---------- le petit iPhone : le même salon, 3 styles (vraies photos et vrais charms Loginail) ---------- */
  const LOOKS = [
    { photo: L + "univers-photos/cerise/1.webp", police: "400 19px 'Cherry Bomb One',cursive", coul: "#B5475E", carte: "#FFF4F6", txt: "#7A1F33", fond: "radial-gradient(circle at 25% 35%,#fff 0 2.4px,transparent 3px) 0 0/14px 14px,#F7C9D5", ch: [["cerisedisco", "6%", "36%"], ["noeudgelee", "70%", "40%"]] },
    { photo: L + "univers-photos/baddie/1.webp", police: "400 20px 'UnifrakturMaguntia',serif", coul: "#1E1C1B", carte: "rgba(20,18,20,.88)", txt: "#F3E9EC", fond: "repeating-linear-gradient(45deg,#1E1C1B 0 6px,#2A2628 6px 12px)", ch: [["araignee", "8%", "34%"], ["lunegothique", "68%", "38%"]], sombre: 1 },
    { photo: L + "univers-photos/bling/1.webp", police: "italic 500 19px 'Playfair Display',serif", coul: "#8A6A3E", carte: "#FBF7F1", txt: "#5A4630", fond: "linear-gradient(160deg,#EFE4D6,#D9C6AE)", ch: [["perle", "6%", "36%"], ["coeurchrome", "70%", "40%"]] }];
  /* 03/12 (Marie : « le fond, il doit être bleu […] un faux truc bleu, que tout soit bleu ») : sur la carte de l'Accueil, 3 sites bleu ciel et argent */
  const NB = "https://loginail.fr/loginail-site/fonds-img/noeuds-bleus.webp";
  const CIEL = [
    { photo: "loginail-app2/visite/fille.jpg", police: "italic 500 19px 'Playfair Display',serif", coul: "#1F2E5C", carte: "#F7FBFF", txt: "#1F2E5C", fond: `url(${NB}) center/cover #E6F0FA`, res: "#2F4C7A", ch: [["macaronbleu", "6%", "36%"], ["papillonbleu", "70%", "40%"]] },
    { photo: L + "univers-photos/chrome/1.webp", police: "400 19px 'Cherry Bomb One',cursive", coul: "#2F4C7A", carte: "#FFFFFF", txt: "#1F2E5C", fond: "repeating-conic-gradient(#CFE3F6 0 25%,#F7FBFF 0 50%) 0 0/12px 12px", res: "#2F4C7A", ch: [["coeurchrome", "6%", "36%"], ["noeudnacre", "70%", "40%"]] },
    { photo: L + "univers-photos/cristal/1.webp", police: "italic 500 19px 'Playfair Display',serif", coul: "#2F4C7A", carte: "#F7FBFF", txt: "#1F2E5C", fond: "linear-gradient(170deg,#EEF6FD,#BFDDF6)", res: "#1F2E5C", ch: [["noeudnacre", "6%", "36%"], ["macaronbleu", "70%", "40%"]] }];
  const look = (x, i) => `<div class="cs-look${i ? "" : " on"}"><div class="cs-photo" style="background-image:url('${x.photo}')"></div><div class="cs-bas" style="background:${x.fond}"></div>
    <div class="cs-carte" style="background:${x.carte};color:${x.txt}"><div class="cs-pro">PROTHÉSISTE ONGULAIRE</div><div class="cs-nom" style="font:${x.police};color:${x.sombre ? "#F3E9EC" : x.coul}">Ton salon</div><div class="cs-av">★★★★★ 5,0 · 48 avis</div><div class="cs-res" style="background:${x.res || (x.sombre ? "#B5475E" : x.coul)}">RÉSERVER</div></div>
    ${x.ch.map(([n, l, t], k) => `<img class="cs-ch" src="${L}charms-mini/${n}.webp?q=256" style="left:${l};top:${t};animation-delay:-${k * 1.3}s" alt="">`).join("")}</div>`;
  const mini = (notif, jeu) => `<div class="cs-mt"><div class="cs-ec" data-cs-mini><div class="cs-di"></div>${(jeu || LOOKS).map(look).join("")}${notif ? '<div class="cs-notif"><b>✓</b><span>Nouvelle réservation<em>Léa · samedi 14 h · Pose gel</em></span></div>' : ""}</div></div>`;

  /* ---------- 1 · Mon site, sans site ---------- */
  const ecranSite = () => `<div class="cs-plein"><div class="cs-kick">TON SITE</div><div class="cs-h" role="heading" aria-level="2">Ton site, prêt en<br><em>1 minute</em></div>
    <div class="cs-scene"><div class="cs-halo"></div>
      <img class="cs-flot" src="${L}charms-mini/fraiseperle.webp?q=256" style="left:calc(50% - 132px);top:14%" alt=""><img class="cs-flot" src="${L}charms-mini/coeurchrome.webp?q=256" style="right:calc(50% - 130px);top:56%;animation-delay:-2s" alt="">
      ${mini(true)}</div>
    <button class="cs-go" data-cs="creer">Créer mon site</button><div class="cs-sous">Tu pourras tout changer après</div></div>`;
  const si0 = VUES.si;
  VUES.si = () => sansSite() ? ecranSite() : si0();

  /* ---------- 2 · l'Accueil, sans site : la carte « Étape 1 » tout en haut ---------- */
  const carte = () => `<div class="cs-invite"><div class="cs-t"><div class="cs-k">ÉTAPE 1</div><h3>Ton site t’attend</h3><p>1 minute, rien à écrire. Tes clientes réservent dessus, jour et nuit.</p><button data-go="si">Créer mon site</button></div>${mini(false, CIEL)}</div>`;
  const acc0 = VUES.acc;
  VUES.acc = () => { const h = acc0(); if (!sansSite()) return h;
    const f = document.createElement("div"); f.innerHTML = h;
    const t = f.querySelector(".tete") || f.querySelector("h1") && f.querySelector("h1").parentElement;
    if (t) t.insertAdjacentHTML("afterend", carte()); else f.insertAdjacentHTML("afterbegin", carte());
    return f.innerHTML; };

  /* les petits iPhones changent de style toutes les 2,6 s ; la réservation tombe au 2e style */
  let pas = 0;
  setInterval(() => { if (document.hidden || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const M = E.querySelectorAll(".vue.on [data-cs-mini]"); if (!M.length) return; pas = (pas + 1) % LOOKS.length;
    M.forEach(m => { m.querySelectorAll(".cs-look").forEach((l, k) => l.classList.toggle("on", k === pas)); const n = m.querySelector(".cs-notif"); if (n) n.classList.toggle("on", pas === 1); }); }, 2600);

  /* ---------- 3 · la création, en plein écran ---------- */
  const fermeC = () => E.querySelectorAll(".cs-pont").forEach(o => o.remove());
  function ouvreCreation() {
    fermeC();
    const o = document.createElement("div"); o.className = "cs-pont";
    o.innerHTML = `<iframe title="Créer mon site" src="${SITE}appli-pont.html?p=creer&t=${Date.now()}"></iframe><button class="cs-x" aria-label="Fermer">×</button>`;
    E.appendChild(o); o.querySelector(".cs-x").onclick = fermeC;
  }
  addEventListener("click", e => { const b = e.target.closest && e.target.closest('[data-cs="creer"]'); if (!b) return;
    e.preventDefault(); e.stopPropagation(); ouvreCreation(); }, true);

  /* Personnaliser renvoie son site : on le range (salon, prestations, horaires, adresse du site), puis Mon site s'affiche avec SON site */
  let range = false;
  addEventListener("message", async m => {
    if (m.origin !== SITEO || !m.data || m.data.loginail !== "enregistre" || !m.data.br || !E.querySelector(".cs-pont") || range) return;
    if (S.site) { fermeC(); return; }   /* elle avait déjà un site : le pont normal l'a enregistré */
    range = true;
    const o = E.querySelector(".cs-pont"); o.classList.add("range"); o.insertAdjacentHTML("beforeend", '<div class="cs-range" role="status"><i></i>Je range ton site…</div>');
    try {
      const b = Object.assign(brouillon() || {}, m.data.br); localStorage.setItem("loginail-brouillon", JSON.stringify(b));
      await rangeBrouillonOublie(S.user, b);
      await chargeTout(); S.onglet = "si"; fermeC(); rendu();
      dit("Ton site est prêt");
    } catch (x) { console.error(x); fermeC(); rendu(); dit("Oups, ton site n’a pas pu se ranger. Réessaie."); }
    range = false;
  });

  const st = document.createElement("style");
  st.textContent = `@font-face{font-family:'Cherry Bomb One';src:url(${L}polices/CherryBombOne-400-latin.woff2) format('woff2');font-display:swap}
@font-face{font-family:'UnifrakturMaguntia';src:url(${L}polices/UnifrakturMaguntia-400-latin.woff2) format('woff2');font-display:swap}
@font-face{font-family:'Playfair Display';font-weight:500;src:url(${L}polices/PlayfairDisplay-500-latin.woff2) format('woff2');font-display:swap}
#E .cs-mt{position:relative;flex:none;width:150px;height:325px;border-radius:30px;background:#111;padding:5px;box-shadow:0 26px 40px -18px rgba(60,20,30,.55),0 0 0 1px rgba(255,255,255,.08) inset}
#E .cs-ec{position:relative;width:100%;height:100%;border-radius:25px;overflow:hidden;background:#fff}
#E .cs-di{position:absolute;top:6px;left:50%;transform:translateX(-50%);width:44px;height:13px;border-radius:9px;background:#111;z-index:9}
#E .cs-look{position:absolute;inset:0;opacity:0;transition:opacity .7s ease}
#E .cs-look.on{opacity:1}
#E .cs-photo{position:absolute;left:0;right:0;top:0;height:57%;background-size:cover;background-position:center 30%;transform:scale(1.08);transition:transform 2.8s ease-out}
#E .cs-look.on .cs-photo{transform:scale(1)}
#E .cs-carte{position:absolute;left:9px;right:9px;top:50%;border-radius:12px;padding:9px 6px 8px;text-align:center;box-shadow:0 8px 16px -8px rgba(0,0,0,.4)}
#E .cs-pro{font-size:5.3px;letter-spacing:.18em;opacity:.7}
#E .cs-nom{margin-top:3px;line-height:1;white-space:nowrap}
#E .cs-av{font-size:5.5px;opacity:.7;margin-top:4px}
#E .cs-res{margin:6px auto 0;width:84%;border-radius:99px;padding:5px 0;font-size:5.4px;letter-spacing:.16em;color:#fff}
#E .cs-bas{position:absolute;left:0;right:0;bottom:0;height:26%}
#E .cs-ch{position:absolute;width:34px;filter:drop-shadow(0 4px 5px rgba(0,0,0,.3));transform-origin:50% 0;animation:csBalance 3s ease-in-out infinite;opacity:0;transition:opacity .4s .5s}
#E .cs-look.on .cs-ch{opacity:1}
@keyframes csBalance{0%,100%{rotate:-7deg}50%{rotate:7deg}}
#E .cs-notif{position:absolute;left:7px;right:7px;top:24px;z-index:8;display:flex;gap:6px;align-items:center;padding:6px 7px;border-radius:11px;background:rgba(255,255,255,.9);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:0 6px 14px -6px rgba(0,0,0,.4);transform:translateY(-140%);opacity:0;transition:transform .5s cubic-bezier(.2,.9,.3,1.3),opacity .3s}
#E .cs-notif.on{transform:none;opacity:1}
#E .cs-notif b{flex:none;width:17px;height:17px;border-radius:5px;background:#B5475E;color:#fff;display:grid;place-items:center;font-size:9px}
#E .cs-notif span{font-size:6.6px;line-height:1.25;color:#1E1C1B;text-align:left}#E .cs-notif em{display:block;font-style:normal;color:#6B625C}
#E .cs-plein{position:absolute;inset:0;background:radial-gradient(130% 60% at 50% 4%,#F3C9D4 0%,#F8E3E8 38%,#FBF6F3 70%);padding:max(56px,calc(env(safe-area-inset-top) + 30px)) 22px calc(112px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;align-items:center;text-align:center;overflow:hidden}
#E .cs-kick{font-size:11px;letter-spacing:.24em;color:#B5475E}
#E .cs-h{font:400 34px/1.05 LoginailTitre,Jost,sans-serif!important;margin:6px 0 0!important;padding:0!important;border:0!important;color:#1E1C1B!important;text-transform:none!important;letter-spacing:0!important;display:block!important}
#E .cs-h em{font-style:italic;font-family:LoginailTitre,Jost,sans-serif;font-weight:500;color:#B5475E;white-space:nowrap}
#E .cs-scene{position:relative;flex:1;min-height:0;width:100%;display:flex;align-items:center;justify-content:center;margin:14px 0}
#E .cs-scene .cs-mt{transform-origin:50% 50%}
#E .cs-halo{position:absolute;left:50%;top:50%;width:280px;height:280px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.95),rgba(255,255,255,0) 65%)}
#E .cs-scene>div:not(.cs-halo),#E .cs-scene>img{position:relative}
#E .cs-flot{position:absolute!important;z-index:2;width:42px;filter:drop-shadow(0 6px 8px rgba(0,0,0,.25));animation:csFlotte 4s ease-in-out infinite}
@keyframes csFlotte{0%,100%{translate:0 0;rotate:-8deg}50%{translate:0 -10px;rotate:6deg}}
#E .cs-go{flex:none;position:relative;overflow:hidden;width:100%;max-width:400px;height:56px;border:0;border-radius:99px;background:#2B1D20;color:#fff;font:500 17px Jost,sans-serif;cursor:pointer;box-shadow:0 14px 28px -16px rgba(43,29,32,.9);transition:transform .12s;-webkit-tap-highlight-color:transparent}
#E .cs-go:active{transform:scale(.97)}
#E .cs-go::after{content:"";position:absolute;top:0;bottom:0;width:40%;left:-50%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.28),transparent);animation:csBrille 3.2s ease-in-out infinite}
@keyframes csBrille{0%,60%{left:-50%}100%{left:120%}}
#E .cs-sous{flex:none;font-size:13px;color:#8A817A;margin-top:9px}
#E .cs-invite{position:relative;margin:14px 0 6px;border-radius:26px;overflow:hidden;background:linear-gradient(160deg,#E6F1FB,#C9DFF4);color:#1F2B40;padding:18px 14px 16px 18px;display:flex;gap:12px;align-items:center;box-shadow:0 22px 40px -26px rgba(31,43,64,.55)}
#E .cs-invite .cs-t{flex:1;min-width:0;text-align:left}
#E .cs-k{font-size:10px;letter-spacing:.22em;color:#2F4C7A}
#E .cs-invite h3{font:400 28px/1.05 LoginailTitre,Jost,sans-serif;margin:6px 0 0;color:#1F2B40}
#E .cs-invite p{font-size:13px;line-height:1.35;margin:6px 0 12px;color:#3B4A63}
#E .cs-invite button{border:0;border-radius:99px;background:#2F4C7A;color:#fff;font:500 14px Jost,sans-serif;padding:11px 15px;cursor:pointer;white-space:nowrap}
#E .cs-invite button:active{transform:scale(.97)}
#E .cs-invite .cs-mt{width:98px;height:212px;border-radius:21px;padding:4px;transform:rotate(6deg);margin-right:-4px}
#E .cs-invite .cs-ec{border-radius:17px}#E .cs-invite .cs-nom{font-size:13px!important}#E .cs-invite .cs-carte{left:5px;right:5px;padding:7px 4px 6px}#E .cs-invite .cs-pro{font-size:4.2px}#E .cs-invite .cs-ch{width:24px}#E .cs-invite .cs-di{width:30px;height:9px;top:4px}
#E .cs-pont{position:absolute;inset:0;z-index:210;border-radius:inherit;overflow:hidden;background:#F6F3EF;animation:monte .3s both}
#E .cs-pont iframe{width:100%;height:100%;border:0;display:block}
#E .cs-x{position:absolute;top:calc(12px + env(safe-area-inset-top));right:12px;z-index:2;width:38px;height:38px;border-radius:50%;border:0;background:rgba(30,28,27,.82);color:#fff;font-size:22px;line-height:38px;padding:0;cursor:pointer}
#E .cs-range{position:absolute;inset:0;z-index:3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(251,246,243,.94);font:400 17px Jost,sans-serif;color:#1E1C1B}
#E .cs-range i{width:34px;height:34px;border-radius:50%;border:3px solid #F3C9D4;border-top-color:#B5475E;animation:csTourne .8s linear infinite}
#E .cs-pont.range .cs-x{display:none}
@keyframes csTourne{to{rotate:360deg}}
@media (max-height:720px){#E .cs-scene .cs-mt{transform:scale(.82)}#E .cs-h{font-size:30px}}
@media (max-height:620px){#E .cs-scene .cs-mt{transform:scale(.66)}#E .cs-flot{display:none}}
@media (max-width:350px){#E .cs-invite .cs-mt{display:none}}
@media (prefers-reduced-motion:reduce){#E .cs-ch,#E .cs-flot,#E .cs-go::after,#E .cs-look,#E .cs-photo{animation:none!important;transition:none!important}}`;
  document.head.appendChild(st);
})();
