/* 22/12 (Marie : « ça met du temps à charger […] j'aimerais que directement elle puisse avoir toute la vision de toute la globalité de la chose ») :
   LES MODÈLES DES LOOKS. Fabriquer la vraie image de son site dans un look prend 1 à 2 s par look (choisir-look.js) : pendant ce temps, les cartes étaient vides.
   Ici, le haut de son site dans chaque look est dessiné tout de suite, dans la page : le fond et les charms du look (deux images rangées DANS l'appli, prises sur un vrai site :
   looks-grand/modeles/, outils/fabrique-modeles-looks.py), et par-dessus SA photo, SON nom, SA ville, aux mesures exactes de l'en-tête « cadre » du site
   (celui de tous les looks) : quand la vraie image prend la place (site-a-toi.js), rien ne bouge. Sert aussi à l'aperçu pendant la création (premiere-ouverture.js).

   window.__modele = { a(look), html(look, son site, { sans : sans les charms, attente : pendant la création, ce qui manque est écrit en attendant, h : la hauteur }),
     regle(élément) (la taille du nom, une fois posé dans la page), maj(élément, son site, o) (change sur place), teintes(look), avance([looks]) (les images, à l'avance) } */
(() => { "use strict";
  const D = "loginail-app2/looks-grand/modeles/";
  /* look : [images, a des charms, écriture, carte, textes, nom, bouton, texte du bouton, étoiles] — écrit par outils/fabrique-modeles-looks.py */
  const L = { /*TABLE*/
    "Gelée rose": ["gelee-rose", 1, "PermanentMarker-400-latin.woff2", "#edc9d1", "#9a5d6b", "#d9919c", "#daa0b0", "#ffffff", "#ae808d"],
    "Tête dans les nuages": ["tete-dans-les-nuages", 1, "HennyPenny-latin.woff2", "#cedbe9", "#4f6f93", "#1f2e5c", "#24344f", "#ffffff", "#1d2a3f"],
    "Cyber disco": ["cyber-disco", 1, "Monoton-400-latin.woff2", "#d6caed", "#7b62a8", "#432262", "#8b2cf5", "#ffffff", "#6f23c4"],
    "Léopard rose": ["leopard-rose", 0, "RubikBeastly-latin.woff2", "#f1cdc6", "#c0503a", "#7a1f33", "#7a1f33", "#ffffff", "#621929"],
    "Été au Brésil": ["ete-au-bresil", 1, "PlayfairDisplay-500-latin.woff2", "#f1e8c6", "#6a4e1c", "#c19e33", "#6b6b40", "#ffffff", "#565633"],
    "Princesse nacrée": ["princesse-nacree", 1, "CinzelDecorative-400-latin.woff2", "#e7ded0", "#6e6253", "#7b620a", "#9dafc8", "#ffffff", "#7e8ca0"],
    "Baladeur rose": ["baladeur-rose", 1, "Shrikhand-400-latin.woff2", "#e7d0e4", "#8a6a86", "#7a1f33", "#c8326a", "#ffffff", "#a02855"],
    "Tropical holo": ["tropical-holo", 1, "Fascinate-400-latin.woff2", "#c5d1f4", "#2f4fc0", "#1f2e5c", "#2f57e8", "#ffffff", "#2646ba"],
    "Piercings marine": ["piercings-marine", 1, "Oswald-500-latin.woff2", "#e7dcd0", "#5f574f", "#1f2e5c", "#1f2e5c", "#ffffff", "#19254a"],
    "Disco cerisier": ["disco-cerisier", 1, "Knewave-400-latin.woff2", "#df81ac", "#412a32", "#ffffff", "#a3cd56", "#ffffff", "#82a445"],
    "Sirène gothique": ["sirene-gothique", 1, "UnifrakturMaguntia-400-latin.woff2", "#ebe0e5", "#433f3f", "#775070", "#c3acc1", "#ffffff", "#9c8a9a"],
    "Saint-Valentin": ["saint-valentin", 1, "Oswald-500-latin.woff2", "#ebcecc", "#9a6e70", "#c8243a", "#e3122c", "#ffffff", "#b60e23"],
    "Printemps": ["printemps", 1, "Oswald-500-latin.woff2", "#edc9d1", "#9a5d6b", "#7a1f33", "#7a1f33", "#ffffff", "#621929"],
    "Été": ["ete", 1, "Oswald-500-latin.woff2", "#dae7d0", "#5e7454", "#1e1c1b", "#1e1c1b", "#ffffff", "#181616"],
    "Halloween": ["halloween", 1, "Oswald-500-latin.woff2", "#f6f3ef", "#1e1c1b", "#1e1c1b", "#ff5a14", "#ffffff", "#cc4810"],
    "Noël": ["noel", 1, "Oswald-500-latin.woff2", "#f1c6cc", "#a01c2e", "#c8243a", "#e3122c", "#ffffff", "#b60e23"],
    "Miami": ["miami", 1, "TradeWinds-latin.woff2", "#f1c6d2", "#b4587a", "#c2185b", "#e0457b", "#ffffff", "#b33762"],
    "Citron chrome": ["citron-chrome", 1, "FrauncesItalique-latin.woff2", "#f1e6c6", "#8a7230", "#8a4b00", "#d9780f", "#ffffff", "#ae600c"],
    "Baddie bleue": ["baddie-bleue", 1, "RubikBubbles-400-latin.woff2", "#cedbe9", "#4f6f93", "#1c4e9c", "#2f6fd0", "#ffffff", "#2659a6"],
    "Sunny": ["sunny", 1, "FrauncesItalique-latin.woff2", "#c6e2f1", "#2f7ba0", "#1e5fa8", "#f08a24", "#ffffff", "#c06e1d"],
    "Zèbre fuchsia": ["zebre-fuchsia", 1, "Griffy-latin.woff2", "#f1c6d2", "#b4587a", "#c4006a", "#e5007d", "#ffffff", "#b70064"],
    "Fleurs de verre": ["fleurs-de-verre", 1, "KaushanScript-latin.woff2", "#f1c6d2", "#b4587a", "#c2447f", "#d85c97", "#ffffff", "#ad4a79"],
    "Vichy bleu": ["vichy-bleu", 1, "KaushanScript-latin.woff2", "#cedbe9", "#4f6f93", "#63aaf2", "#f08ec2", "#ffffff", "#c0729b"],
    "Papillon holo": ["papillon-holo", 1, "KaushanScript-latin.woff2", "#d6caed", "#7b62a8", "#8a4fb5", "#a05cc8", "#ffffff", "#804aa0"],
    "Perles et strass": ["perles-et-strass", 1, "KaushanScript-latin.woff2", "#c6e2f1", "#2f7ba0", "#2a5b9c", "#3e78c4", "#ffffff", "#32609d"],
    "Rio": ["rio", 1, "TradeWinds-latin.woff2", "#f1e6c6", "#8a7230", "#0b6b3a", "#0e8a4b", "#ffffff", "#0b6e3c"],
    "Chrome glacé": ["chrome-glace", 1, "Knewave-400-latin.woff2", "#dadadd", "#55565e", "#2a2c33", "#23252b", "#ffffff", "#1c1e22"],
    "Après-ski": ["apres-ski", 1, "Fredoka-600-latin.woff2", "#c6e2f1", "#2f7ba0", "#1c4e9c", "#2f6fd0", "#ffffff", "#2659a6"],
    "Vert acide": ["vert-acide", 1, "Knewave-400-latin.woff2", "#dce7d0", "#6b8560", "#4b6b00", "#6e9a00", "#ffffff", "#587b00"],
    "Damier rose": ["damier-rose", 1, "RubikBubbles-400-latin.woff2", "#f1c6d2", "#b4587a", "#c2003f", "#e0114f", "#ffffff", "#b30e3f"],
    "Cerise coquette": ["cerise-coquette", 1, "Vibur-latin.woff2", "#f1c6d2", "#b4587a", "#7a1f33", "#e3122c", "#ffffff", "#b60e23"],
    "Rubis léopard": ["rubis-leopard", 1, "Rochester-latin.woff2", "#eccfcb", "#9c6b66", "#7a1f33", "#7c1218", "#ffffff", "#630e13"],
    "Orchidée": ["orchidee", 1, "LilyScriptOne-400-latin.woff2", "#f1c6d2", "#b4587a", "#a8125f", "#cc1f78", "#ffffff", "#a31960"],
    "Strass et damier": ["strass-et-damier", 1, "Knewave-400-latin.woff2", "#c6e2f1", "#2f7ba0", "#0f2a5c", "#111111", "#ffffff", "#0e0e0e"],
    "Chrome noir": ["chrome-noir", 1, "UnifrakturCook-latin.woff2", "#dadadd", "#55565e", "#1e1c1b", "#1e1c1b", "#ffffff", "#181616"],
    "Zèbre glacier": ["zebre-glacier", 1, "Monoton-400-latin.woff2", "#c6e2f1", "#2f7ba0", "#14305e", "#1f4a8c", "#ffffff", "#193b70"],
    "Disco vinyle": ["disco-vinyle", 1, "LilyScriptOne-400-latin.woff2", "#d6caed", "#7b62a8", "#5b1280", "#7a1fa8", "#ffffff", "#621986"],
    "Léopard lilas": ["leopard-lilas", 1, "RubikBubbles-400-latin.woff2", "#d6caed", "#7b62a8", "#6b2fa0", "#7b3fc0", "#ffffff", "#62329a"],
    "Cœurs chromés": ["c-urs-chromes", 1, "RubikBubbles-400-latin.woff2", "#d6caed", "#7b62a8", "#6b2fa0", "#8a46cc", "#ffffff", "#6e38a3"]
  /*FIN*/ };
  /* 24/12 : son site SANS look (« Partir de zéro »), aux couleurs de départ de Personnaliser ; ce n'est pas un look : il n'est jamais dans la liste */
  L.nu = ["nu-aura", 0, "Shrikhand-400-latin.woff2", "#cedbe9", "#4f6f93", "#1f2e5c", "#24344f", "#ffffff", "#1d2a3f"];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const a = n => !!L[n], fam = n => "mo-" + L[n][0];
  /* ce qui est à elle */
  const photo = b => (b && b.photos && b.photos[0] && b.photos[0].url) || "";
  const fondPhoto = u => `background-image:url("${String(u || D + "attente.webp").replace(/["\\\s]/g, encodeURIComponent)}")`;
  const metier = (b, o) => "Prothésiste ongulaire" + (b.ville ? " · " + b.ville : o.attente ? " · Ta ville" : "");
  const avis = (b, o) => b.note && b.nbAvis ? `${(+b.note).toFixed(1).replace(".", ",")} · ${b.nbAvis} avis Google` : o.attente ? "Tes avis Google" : "";
  const nom = b => (b.nom || "").trim() || "Ton salon", clN = (b, av) => "mo-n" + (av ? b.nbAvis ? "" : " mo-g" : " mo-non");
  function html(n, b, o) { if (!a(n)) return ""; o = o || {}; b = b || {}; police(n); const l = L[n], av = avis(b, o);
    return `<div class="mo" data-modele="${esc(n)}" style="--mo-c:${l[3]};--mo-t:${l[4]};--mo-n:${l[5]};--mo-b:${l[6]};--mo-bt:${l[7]};--mo-e:${l[8]};--mo-p:'${fam(n)}';--mo-h:${o.h || 770}px"><img class="mo-f" src="${D + l[0]}-fond.webp" alt="" draggable="false"><i class="mo-ph" style="${esc(fondPhoto(photo(b)))}"></i>
      <div class="mo-tx"><span class="mo-k">${esc(metier(b, o))}</span><b class="mo-nom">${esc(nom(b))}</b><span class="${clN(b, av)}"><em>★★★★★</em><span>${esc(av)}</span></span><span class="mo-r">Réserver un créneau</span></div>${l[1] ? `<img class="mo-ch" src="${D + l[0]}-charms.webp" alt="" draggable="false"${o.sans ? " hidden" : ""}>` : ""}</div>`; }
  /* le nom tient toujours sur une ligne, et le bouton ne dépasse jamais : EXACTEMENT le calcul du vrai site (loginail-creer/perso/perso-pilote.js, ajusteBouton),
     sinon le nom sauterait quand la vraie image prend la place */
  function regle(m) { if (!m || !m.isConnected || !m.offsetWidth) return; const h = m.querySelector(".mo-nom"), t = m.querySelector(".mo-tx"), b = m.querySelector(".mo-r"); if (!h) return; h.style.fontSize = ""; t.style.translate = ""; let k = parseFloat(getComputedStyle(h).fontSize) || 44, i = 0;
    while ((h.scrollWidth > h.clientWidth + 1 || h.scrollWidth > 345) && k > 18 && i++ < 40) { k *= .95; h.style.fontSize = k.toFixed(1) + "px"; }
    const d = Math.ceil(t.offsetTop + b.offsetTop + b.offsetHeight - (m.offsetHeight - 30)); if (d > 0 && d < 82) t.style.translate = `0 -${d}px`; }
  function maj(m, b, o) { if (!m) return; o = o || {}; const av = avis(b, o), h = m.querySelector(".mo-nom"), n = m.querySelector(".mo-n"), ph = m.querySelector(".mo-ph"), u = photo(b);
    if (h.textContent !== nom(b)) h.textContent = nom(b); m.querySelector(".mo-k").textContent = metier(b, o); n.className = clN(b, av); n.lastChild.textContent = av; if (ph._u !== u) { ph._u = u; ph.setAttribute("style", fondPhoto(u)); } regle(m); }
  /* son écriture : dans l'appli elle aussi ; dès qu'elle est là, les noms déjà posés reprennent la bonne taille */
  const polices = {}; const police = n => { if (polices[n]) return polices[n]; try { const F = new FontFace(fam(n), `url("${D}polices/${L[n][2]}")`); document.fonts.add(F); return polices[n] = F.load().then(() => document.querySelectorAll(".mo").forEach(m => { if (m.dataset.modele === n) regle(m); })).catch(() => { delete polices[n]; }); } catch (e) { return Promise.resolve(); } };
  /* ses couleurs, pour habiller le reste de l'aperçu pendant la création */
  const teintes = n => { if (!a(n)) return null; police(n); const l = L[n]; return { pol: fam(n), fond: D + l[0] + "-fond.webp", carte: l[3], texte: l[4], nom: l[5], btn: l[6], btnT: l[7] }; };
  /* à l'avance, sans se presser : ce qu'elle va voir (dans l'iPhone tout est déjà dans l'appli ; sur le site de l'appli, ça arrive d'internet) */
  const vues = {}; let file = [], court = 0; const suite = () => { while (court < 3 && file.length) { const i = new Image(), u = file[0]; vues[u] = i; court++; i.onload = i.onerror = () => { vues[u] = 1; court--; suite(); };   /* 25/12 : chargée, on la lâche (gardée ici, l'iPhone la garde ouverte en mémoire, 5 Mo chacune) */ i.src = file.shift(); } };
  const avance = noms => { noms.filter(a).forEach(n => { [D + L[n][0] + "-fond.webp", L[n][1] ? D + L[n][0] + "-charms.webp" : ""].forEach(u => { if (u && !(u in vues)) { vues[u] = 1; file.push(u); } }); }); suite(); noms.filter(a).forEach(police); };
  window.__modele = { a, html, regle, maj, teintes, avance, looks: () => Object.keys(L).filter(n => n !== "nu") };

  const st = document.createElement("style"); st.textContent = `.mo{position:absolute;left:0;top:0;width:393px;height:var(--mo-h,770px);overflow:hidden;transform:scale(var(--mo-z,1));transform-origin:0 0;background:var(--mo-c);pointer-events:none;text-align:center;font:400 16px Jost,sans-serif;-webkit-user-select:none;user-select:none}
html #E#E .mo>img{position:absolute;left:0;top:0;width:393px;height:852px;max-width:none;display:block;object-fit:cover;object-position:0 0;margin:0;border:0;border-radius:0;filter:none;transform:none;animation:none;opacity:1;z-index:auto;transition:opacity .22s ease}html #E#E .mo>img[hidden]{display:none}
.mo-ph{position:absolute;left:20px;top:84px;width:353px;height:clamp(380px,calc(var(--mo-h,770px)*.56),500px);border-radius:26px;background:center/cover no-repeat;box-shadow:0 0 0 5px rgba(255,255,255,.95),0 26px 46px -22px rgba(0,0,0,.45)}
.mo-tx{position:absolute;left:20px;top:calc(110px + clamp(380px,calc(var(--mo-h,770px)*.56),500px));width:353px;box-sizing:border-box;padding:18px 22px 22px;border-radius:24px;display:flex;flex-direction:column;align-items:center;background:var(--mo-c);color:var(--mo-t);box-shadow:0 16px 30px -22px rgba(0,0,0,.4)}
html #E .mo-k{display:block;font:400 10.5px/15px Jost,sans-serif;letter-spacing:3.15px;text-transform:uppercase;color:var(--mo-t);opacity:.8}
html #E .mo-nom{display:block;margin:10px 0 12px;font:400 44px/1.02 var(--mo-p),'Playfair Display',serif;letter-spacing:normal;white-space:nowrap;color:var(--mo-n)}
html #E .mo-n{display:flex;align-items:center;gap:8px;box-sizing:border-box;height:32px;margin-bottom:6px;padding-top:12px;border-top:1px solid rgba(246,243,239,.5);font:400 13px/19px Jost,sans-serif;letter-spacing:.78px;color:var(--mo-t);opacity:.9}html #E .mo-n.mo-non{display:none}html #E .mo-n.mo-g{opacity:.6}
html #E .mo-n em{font:400 11px/16px Jost,sans-serif;font-style:normal;letter-spacing:2px;color:var(--mo-e)}
html #E .mo-r{display:block;height:52px;margin-top:16px;padding:0 30px;border-radius:26px;background:var(--mo-b);color:var(--mo-bt);font:500 11px/52px Jost,sans-serif;letter-spacing:2.64px;text-transform:uppercase;white-space:nowrap;box-shadow:0 14px 26px -16px rgba(0,0,0,.6)}
/* 24/12 (D515) : son site sans look = le départ fait par Marie, mesuré sur le vrai site : la photo en Portrait à bords droits (la même découpe que le site, son ombre à part), le nom en 36 px, le bouton dans la même écriture */
html #E .mo[data-modele="nu"] .mo-ph{left:-2.5px;top:60px;width:398px;height:474px;border-radius:0;box-shadow:none;clip-path:path("M39.3 24 L358.7 24 L358.7 416 L39.3 416 Z")}
.mo[data-modele="nu"]::after{content:"";position:absolute;left:36.8px;top:84px;width:319.4px;height:392px;box-shadow:0 18px 44px rgba(60,30,40,.38)}
html #E .mo[data-modele="nu"] .mo-tx{top:536px;z-index:1}
html #E .mo[data-modele="nu"] .mo-nom{font-size:36px}html #E .mo[data-modele="nu"] .mo-r{font:400 17.2px/52px var(--mo-p),'Playfair Display',serif;letter-spacing:normal;text-transform:none}`; document.head.appendChild(st);
})();
