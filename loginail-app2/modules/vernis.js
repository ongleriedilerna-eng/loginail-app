/* ===== 16/11 (Marie, décision D19) : le dessin « Vernis » de toute l'appli =====
   Haut rosé avec étoiles ✦, Cormorant pour les titres, heures et prix, une couleur d'accent au choix (7 teintes, ronds « Duos »),
   un seul bouton foncé par zone, barre du bas collée en bas, plus aucun petit titre en majuscules espacées.
   Ce fichier est chargé EN DERNIER : il reprend ce que dessinent les autres modules et ne change que le dessin
   (les mêmes boutons, les mêmes gestes, les mêmes données). Il remplace « Mon appli à mes couleurs » (couleurs.js, supprimé). */
(function () {
  const p2 = n => String(n).padStart(2, "0");
  const hh = d => d.getHours() + ":" + p2(d.getMinutes());                       /* 9:00, 15:30 */
  const hFin = d => d.getHours() + " h" + (d.getMinutes() ? " " + p2(d.getMinutes()) : "");   /* 18 h, 18 h 30 */
  const lit = (k, d) => { try { const v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } };
  const ecrit = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  document.addEventListener("input", e => { const t = e.target; if (t && t.id === "c-no") { t.style.height = "50px"; t.style.height = Math.min(150, Math.max(50, t.scrollHeight + 2)) + "px"; } });   /* 29/11 : la note grandit quand on écrit */
  const dom = h => { const t = document.createElement("template"); t.innerHTML = h; return t.content; };
  const enTexte = f => { const d = document.createElement("div"); d.appendChild(f); return d.innerHTML; };
  const svg = (d, w) => `<svg viewBox="0 0 24 24" width="${w || 18}" height="${w || 18}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const IC = {
    goutte: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>', fond: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 15l5-5 4 4 3-3 6 6"/>',
    horloge: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', cloche: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    style: '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.6-.9 1.2-1.8-.5-1-.1-2.2 1.3-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
    perso: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>', charms: '<path d="M12 3l2.2 5.6L20 9l-4.5 3.8L17 19l-5-3.2L7 19l1.5-6.2L4 9l5.8-.4z"/>',
    presta: '<path d="M5 7h14M5 12h14M5 17h9"/>', photos: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M4 17l5-4 4 3 3-2 4 3"/>',
    salon: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>', adresse: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    apropos: '<path d="M5 5h14v10H9l-4 4z"/><path d="M9 9h6M9 12h4"/>', moi: '<circle cx="12" cy="9" r="3.5"/><path d="M5 20c1.2-3.6 4-5 7-5s5.8 1.4 7 5"/>',
    bon: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>', lien: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.7 2.5 14.3 0 17M12 3.5c-2.5 2.7-2.5 14.3 0 17"/>', plus: '<path d="M12 5v14M5 12h14"/>' };

  /* ---------- 1 · les 7 couleurs de l'appli (ronds « Duos ») ---------- */
  /* 07/12 (Marie : « 32 couleurs pour le nuancier sont faisables ») : + 11 couleurs bien différentes des 21 (Pervenche, Bleu roi, Turquoise, Menthe, Vert sapin, Pistache, Moutarde, Pêche, Corail, Vieux rose, Moka) = 32, 4 pages de 8 ; rangées dans l'ordre du cercle des couleurs, du clair au foncé dans chaque famille (Marie : « range les couleurs par ordre ») */
  /* 06/12 (Marie, D234 : « Tu en gardes 21 », choisies parmi 44 écrans d'Accueil) : 21 couleurs, 3 par ligne ; Rose vernis, Lavande, Nude enlevées */
  const T = [
    { id: "ciel", nom: "Ciel", c: "#EEF3F8", rose: "#E6F1FB", acc: "#2F4C7A", fonce: "#1C2B4B", h1: "#C8E6FC", h2: "#EEF6FD", doux: "#6E7A8E" },
    { id: "pervenche", nom: "Pervenche", c: "#F3F4F9", rose: "#E5E8F5", acc: "#5A6FC4", fonce: "#10162D", h1: "#CBD2EB", h2: "#EDEFF8", doux: "#65697B" },
    { id: "roi", nom: "Bleu roi", c: "#F3F5F9", rose: "#E5EAF5", acc: "#1F4FB8", fonce: "#0C1831", h1: "#CBD5EB", h2: "#EDF0F8", doux: "#656C7B" },
    { id: "nuit", nom: "Bleu nuit", c: "#F3F4F9", rose: "#E5E9F5", acc: "#1E2A55", fonce: "#10162D", h1: "#CBD2EB", h2: "#EDEFF8", doux: "#656A7B" },
    { id: "turquoise", nom: "Turquoise", c: "#F3F9F9", rose: "#E5F4F5", acc: "#0E8C93", fonce: "#0C2F31", h1: "#CBEAEB", h2: "#EDF7F8", doux: "#657A7B" },
    { id: "lagon", nom: "Lagon", c: "#F3F9F9", rose: "#E5F5F5", acc: "#1D6F6C", fonce: "#0D312F", h1: "#CBEBEA", h2: "#EDF8F8", doux: "#657B7B" },
    { id: "menthe", nom: "Menthe", c: "#F3F9F7", rose: "#E5F5EF", acc: "#2E8B6A", fonce: "#0F2E23", h1: "#CBEBE0", h2: "#EDF8F4", doux: "#657B73" },
    { id: "sauge", nom: "Sauge", c: "#EFF1EC", rose: "#E4EBE1", acc: "#4F6E55", fonce: "#1E3827", h1: "#D6E2D3", h2: "#EEF2EB", doux: "#637468" },
    { id: "pistache", nom: "Pistache", c: "#F7F9F3", rose: "#F0F5E5", acc: "#6E8F2E", fonce: "#242E0F", h1: "#E0EBCB", h2: "#F4F8ED", doux: "#747B65" },
    { id: "sapin", nom: "Vert sapin", c: "#F3F9F6", rose: "#E5F5ED", acc: "#1F5A3D", fonce: "#102E1F", h1: "#CBEBDC", h2: "#EDF8F2", doux: "#657B70" },
    { id: "kaki", nom: "Kaki", c: "#F8F8F4", rose: "#F1F1E9", acc: "#5F5B3A", fonce: "#262417", h1: "#E4E2D3", h2: "#F5F5EF", doux: "#7B7965" },
    { id: "moutarde", nom: "Moutarde", c: "#F9F7F3", rose: "#F5F0E5", acc: "#A97B12", fonce: "#31260C", h1: "#EBE2CB", h2: "#F8F4ED", doux: "#7B7565" },
    { id: "sable", nom: "Sable", c: "#F8F7F4", rose: "#F1EEE9", acc: "#8F7A58", fonce: "#262017", h1: "#E4DDD3", h2: "#F5F3EF", doux: "#7B7365" },
    { id: "peche", nom: "Pêche", c: "#F9F5F3", rose: "#F5EAE5", acc: "#D0784E", fonce: "#30180D", h1: "#EBD6CB", h2: "#F8F0ED", doux: "#7B6C65" },
    { id: "mandarine", nom: "Mandarine", c: "#F9F5F3", rose: "#F5EBE5", acc: "#D9601C", fonce: "#31190C", h1: "#EBD7CB", h2: "#F8F1ED", doux: "#7B6D65" },
    { id: "corail", nom: "Corail", c: "#F9F4F3", rose: "#F5E8E5", acc: "#C24A35", fonce: "#30120D", h1: "#EBD0CB", h2: "#F8EEED", doux: "#7B6865" },
    { id: "terracotta", nom: "Terracotta", c: "#F4EEEA", rose: "#F4E3DA", acc: "#A4502F", fonce: "#4E2618", h1: "#EFD3C4", h2: "#F7EAE2", doux: "#79645D" },
    { id: "rouge", nom: "Rouge", c: "#F9F3F3", rose: "#F5E5E7", acc: "#C0202E", fonce: "#310C0F", h1: "#EBCBCE", h2: "#F8EDEE", doux: "#7B6567" },
    { id: "cerise", nom: "Cerise", c: "#F9F3F4", rose: "#F5E5E9", acc: "#A8173A", fonce: "#310C15", h1: "#EBCBD3", h2: "#F8EDEF", doux: "#7B656A" },
    { id: "bordeaux", nom: "Bordeaux", c: "#FCF8F8", rose: "#F5E6E8", acc: "#7E2236", fonce: "#2B0F16", h1: "#EDCBD2", h2: "#F8EDEF", doux: "#7B6A6E" },
    { id: "poudre", nom: "Rose poudré", c: "#F9F3F4", rose: "#F3E7EA", acc: "#B9707F", fonce: "#291418", h1: "#E8CFD4", h2: "#F7EEF0", doux: "#7B656A" },
    { id: "vieuxrose", nom: "Vieux rose", c: "#F8F4F5", rose: "#F2E8EA", acc: "#9C5A66", fonce: "#271619", h1: "#E5D2D5", h2: "#F6EFF0", doux: "#7B6569" },
    { id: "bonbon", nom: "Rose bonbon", c: "#F9F3F6", rose: "#F5E5EC", acc: "#D64A8A", fonce: "#310C1D", h1: "#EBCBDA", h2: "#F8EDF2", doux: "#7B656F" },
    { id: "fuchsia", nom: "Fuchsia", c: "#F9F3F6", rose: "#F5E5EC", acc: "#B8185A", fonce: "#310C1B", h1: "#EBCBD8", h2: "#F8EDF1", doux: "#7B656E" },
    { id: "lilas", nom: "Lilas", c: "#F7F3F9", rose: "#EEE8F3", acc: "#9268B0", fonce: "#201528", h1: "#DDD0E6", h2: "#F3EEF6", doux: "#72657B" },
    { id: "mauve", nom: "Mauve", c: "#F8F4F7", rose: "#F1EAF0", acc: "#8E6088", fonce: "#251923", h1: "#E2D4E0", h2: "#F5F0F4", doux: "#7B6578" },
    { id: "prune", nom: "Prune", c: "#F9F3F7", rose: "#F5E5F0", acc: "#6A2A55", fonce: "#2C1123", h1: "#EBCCE1", h2: "#F8EDF4", doux: "#7B6574" },
    { id: "aubergine", nom: "Aubergine", c: "#F9F3F9", rose: "#F5E6F4", acc: "#4B1F4A", fonce: "#2B122B", h1: "#EACCE9", h2: "#F8EDF7", doux: "#7B657B" },
    { id: "taupe", nom: "Taupe", c: "#F7F6F5", rose: "#EFEDEB", acc: "#7A6A60", fonce: "#221E1B", h1: "#E0DAD7", h2: "#F4F2F1", doux: "#7B6E65" },
    { id: "moka", nom: "Moka", c: "#FAF7F5", rose: "#EFE5DF", acc: "#5E3B2E", fonce: "#23150F", h1: "#DECABE", h2: "#F4ECE7", doux: "#786A62" },
    { id: "chocolat", nom: "Chocolat", c: "#F9F5F3", rose: "#F5EAE6", acc: "#4A2A1E", fonce: "#2C1912", h1: "#EAD4CC", h2: "#F8F0ED", doux: "#7B6B65" },
    { id: "graphite", nom: "Graphite", c: "#EFEFF1", rose: "#E6E7EA", acc: "#4A4E55", fonce: "#262A31", h1: "#D9DBE0", h2: "#EEEFF2", doux: "#686E78" }];   /* 02/12 (Marie) : Bleu nuit enlevé (« trop de couleurs ») */
  /* 06/12 (Marie : « tout ce qui est écrit en noir, sur violet, il faut que ce soit violet très très foncé ; nude, marron très très foncé ; pareil pour le reste ») : chaque couleur a son noir dans sa teinte (comme le bleu nuit de Ciel) et son gris assorti (doux) */
  /* 03/12 (Marie : « le 1 d'avant ») : en Ciel, vue Semaine un peu plus foncée ; jour fermé bleuté au lieu de beige ; colonne du jour bleue */
  Object.assign(T.find(t => t.id === "ciel"), { s1: "#C6E0F7", s2: "#E2EDF9", ferme: "#EEF2F7", auj: "#DDEBFA" });   /* 20/12 (D369) : colonne d'aujourd'hui bleu ciel (avant rgba(47,76,122,.06), jamais utilisé) ; fix-planning.js */
  /* 20/12 (D369) : les autres couleurs prennent leur pastel (h1) éclairci à 70 % (fix-planning.js) ; celles où ce pastel ressemblait au gris
     d'un jour fermé (mesuré : écart trop faible) ont ici une teinte un peu plus marquée ; Graphite, sans couleur à lui, prend le bleu ciel */
  Object.entries({ sauge: "#DEE8DC", kaki: "#EBEADF", sable: "#E8E2DA", poudre: "#EFDDE0", vieuxrose: "#EBDCDE", lilas: "#E7DDED", mauve: "#E6DBE5", taupe: "#E1DBD8", graphite: "#DDEBFA" })
    .forEach(([id, c]) => { const t = T.find(x => x.id === id); if (t) t.auj = c; });
  /* 25/12 (D531, Marie : « code-la ») : les rendez-vous du Planning dans une VRAIE teinte claire de la couleur de l'appli. Avant : la couleur des boutons
     à 32 % sur du blanc, donc du gris pour Ciel, Bleu nuit, Sauge, Chocolat… Dans l'ordre : cliente à venir, cliente en cours (écriture blanche),
     puis les 2 rayures de la pause. Une couleur ajoutée un jour sans sa ligne ici garde l'ancien calcul (agenda-vues.js). */
  Object.entries({ ciel: "#BFDDF8 #2F4C7A #E3F0FD #CCE4FA", pervenche: "#CAD3F3 #576BBE #E5E9F8 #D4DBF5", roi: "#BCCEF3 #1F4FB8 #DBE3F4 #C8D6F4", nuit: "#BFC8E8 #1E2A55 #DADEED #C9D0EA", turquoise: "#B0DEE0 #0E7D83 #DAEEEF #C0E4E6", lagon: "#AEDAD9 #1D6F6C #D6EAE9 #BDE0DF", menthe: "#B7DFD0 #2A8061 #DDEFE8 #C5E5D9", sauge: "#BDDBC3 #4F6E55 #DEEBE0 #C9E1CE", pistache: "#D1DCB9 #5F7C28 #E9EEDE #DAE3C7", sapin: "#B2D7C6 #1F5A3D #D6E7DF #C0DDCF", kaki: "#D3D1BB #5F5B3A #E6E6DC #DAD9C7", moutarde: "#E5D5AF #916A11 #F2EBDA #EADDBF", sable: "#E7D3B5 #826F50 #F3EADC #ECDCC4", peche: "#F3D1BF #A35D3C #FBEBE3 #F6DBCC", mandarine: "#F7CCB3 #B75219 #FBE7DC #F9D6C2", corail: "#F2C7BF #C24A35 #F7E3DF #F4D1CB", terracotta: "#EDC9BA #A4502F #F4E3DC #F0D3C7", rouge: "#F6BDC2 #C0202E #F6DCDE #F7C9CC", cerise: "#F0BCC8 #A8173A #F2DADF #F2C7D1", bordeaux: "#E6BFC8 #7E2236 #EDDBDF #E9C9D1", poudre: "#F3CCD4 #9C5E6A #FAE8EB #F6D7DD", vieuxrose: "#EFC7CF #9C5A66 #F6E3E6 #F2D2D8", bonbon: "#F7C4DC #C2437D #FAE3ED #F9D0E3", fuchsia: "#F4BAD2 #B8185A #F5DAE4 #F5C6D9", lilas: "#DFCEED #8961A5 #EFE8F6 #E5D8F1", mauve: "#E6C9E2 #8E6088 #F1E4EF #EBD3E7", prune: "#E0C0D7 #6A2A55 #EADBE6 #E4CADD", aubergine: "#D9BFD9 #4B1F4A #E5D9E5 #DEC9DE", taupe: "#E1CFC4 #7A6A60 #EFE6E1 #E6D8CF", moka: "#E7C3B5 #5E3B2E #EEDDD7 #EACDC2", chocolat: "#E4C0B1 #4A2A1E #EBDAD3 #E7CABE", graphite: "#C9CED6 #4A4E55 #E1E3E7 #D2D6DC" })
    .forEach(([id, v]) => { const t = T.find(x => x.id === id); if (t) [t.rva, t.rvp, t.rv1, t.rv2] = v.split(" "); });
  /* 03/12 (Marie : « l'appli, elle est en bleu ») : Ciel par défaut ; celle qui a choisi une couleur la garde */
  const ANCIENS = {"rose": "poudre", "lavande": "lilas", "nude": "sable"};   /* 06/12 (D234) : celles qui avaient une couleur enlevée passent à la plus proche */
  const teinte = () => { const id = lit("loginail-appli-teinte", "ciel"); return T.find(t => t.id === (ANCIENS[id] || id)) || T.find(t => t.id === "ciel"); };
  /* les anciennes règles des modules (boutons noirs, var(--acc), var(--noir)) prennent le brun foncé de la teinte */
  const poseTeinte = () => { const t = teinte(), s = document.documentElement.style;
    ["c", "rose", "acc", "fonce", "h1", "h2"].forEach(k => s.setProperty("--v-" + k, t[k]));
    ["s1", "s2", "ferme", "auj"].forEach(k => t[k] ? s.setProperty("--v-" + k, t[k]) : s.removeProperty("--v-" + k));   /* vue Semaine : seulement en Ciel ; les autres couleurs gardent h1 / h2 */
    Object.entries({ a: t.rva, p: t.rvp, r1: t.rv1, r2: t.rv2 }).forEach(([k, v]) => v ? s.setProperty("--rvc-" + k, v) : s.removeProperty("--rvc-" + k));   /* le Planning (D531) */
    s.setProperty("--noir", t.fonce); s.setProperty("--creme", t.c); s.setProperty("--acc", t.acc); s.setProperty("--gris", t.doux || "#776D64"); s.setProperty("--v-doux", t.doux || "#776D64");
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = t.h2;
    /* 06/12 (Marie : « si on rajoute des couleurs un jour, faut que ça suive ») : les 3 couleurs du logo d'ouverture gardées dans le téléphone ;
       index.html les lit en premier (avant sa propre liste) : une couleur ajoutée un jour à T suit toute seule, sans rien écrire ailleurs */
    try { localStorage.setItem("loginail-ouv-couleurs", JSON.stringify([t.c, t.h1, t.fonce])); } catch (e) {} };
  poseTeinte();
  /* 14/12 (Marie : « selon la couleur qu'elle met dans son app, ça modifie son app aussi, comme Snapchat ») : dans l'appli iPhone,
     l'icône de l'écran d'accueil prend la couleur choisie (même dessin, fond = la couleur des boutons ; Ciel = l'icône de base).
     Seulement quand elle touche une couleur (jamais à l'ouverture : Apple affiche « Vous avez modifié l'icône de Loginail » à chaque changement).
     Les icônes et le petit outil IconeLoginail sont dans loginail-iphone (resources/icones-couleurs, apple.yml) ; sur app.loginail.fr : rien. */
  const iconeSuit = () => { try { const c = window.Capacitor; if (!(c && c.isNativePlatform && c.isNativePlatform())) return;
      const P = (c.Plugins && c.Plugins.IconeLoginail) || (c.registerPlugin && c.registerPlugin("IconeLoginail")); if (!P || !P.changer) return;
      const id = teinte().id, nom = id === "ciel" ? null : "AppIcon-" + id;
      if (lit("loginail-icone-posee", "") === (nom || "base")) return;   /* 16/12 : déjà cette icône (elle est revenue à sa couleur de départ) : rien, donc pas de message d'Apple */
      Promise.resolve(P.changer({ nom })).then(() => ecrit("loginail-icone-posee", nom || "base")).catch(() => {}); } catch (e) {} };
  /* 16/12 (Marie : « je trouve ça chiant qu'à chaque fois il y ait écrit "Vous avez modifié l'icône" […] comme ça elle peut changer plusieurs fois ») :
     le message vient de l'iPhone et ne s'enlève pas. Alors l'icône ne change plus à chaque rond touché : UNE fois, quand le Nuancier se referme
     (la fenêtre du bas s'en va = #E perd « fe »). Touchée hors d'une fenêtre : une fois, 1,5 s après le dernier rond. La phrase du bas du Nuancier le dit (egal-site-reglages.js). */
  let ICO_ATTEND = false, ICO_T = 0;
  window.__poseTeinte = poseTeinte; window.__iconeSuit = iconeSuit;   /* 24/12 : compte qui change (fix-donnees.js), compte supprimé (app2.js) */
  const iconePose = () => { ICO_ATTEND = false; clearTimeout(ICO_T); iconeSuit(); };
  const iconePlusTard = () => { ICO_ATTEND = true; clearTimeout(ICO_T);
    if (!E.classList.contains("fe")) ICO_T = setTimeout(() => { if (ICO_ATTEND && !E.classList.contains("fe")) iconePose(); }, 1500); };
  new MutationObserver(() => { if (ICO_ATTEND && !E.classList.contains("fe")) iconePose(); }).observe(E, { attributes: true, attributeFilter: ["class"] });

  /* ---------- 2 · « Afficher mon fond en haut » : le fond de son site en bandeau, en haut des écrans (jamais derrière l'agenda) ---------- */
  /* avant le 16/11 ce réglage n'existait qu'avec « Mon appli à mes couleurs » allumé : on garde le choix de celles qui l'avaient */
  const ban = () => { const v = lit("loginail-appli-bandeau", null); return v === "oui" || (v !== "non" && lit("loginail-appli-couleurs", "") === "oui"); };
  const fondDuSite = () => { const b = brouillon() || {}; return b.fond || (S.site && S.site.donnees && S.site.donnees.fond) || ""; };
  let FOND = { nom: "", html: "" }, FP = null;
  /* 23/12 (Marie : « il est toujours activé, mais j'ai plus mon fond du haut ») : dès le 2e changement de look, l'attente d'avant (déjà finie) restait rangée dans FP :
     le nouveau fond n'était plus jamais préparé, jusqu'à la fermeture de l'appli. Maintenant FP ne sert que pendant le chargement de la liste des fonds, et on relit son fond après. */
  const prepareFond = () => { const f = fondDuSite(); if (!f || FOND.nom === f) return Promise.resolve();
    if (window.F100) { try { const i = F100.idx[f]; if (i != null) { FOND = { nom: f, html: '<div class="f100">' + F100.tuile(i) + "</div>" };
          if (!document.getElementById("mcCss") && window.FONDS100) { const c = document.createElement("style"); c.id = "mcCss"; c.textContent = FONDS100.css; document.head.appendChild(c); } } } catch (e) {} return Promise.resolve(); }
    if (!FP) FP = Promise.resolve(window.__chargeF100 ? __chargeF100() : false).catch(() => false).then(() => { FP = null; return window.F100 ? prepareFond() : undefined; });   /* 04/12 (T-52) : les fonds de loginail.fr lus dans une boîte fermée (fix-donnees-memoire.js), plus exécutés dans l'appli */
    return FP; };
  /* 23/12 : « Mon site » est redessiné par plusieurs modules sans passer par rendu() (un look posé, une photo, un texte, une prestation) : le fond du haut partait avec. Il est remis avant que l'image s'affiche */
  const REMET = new MutationObserver(() => { const v = E.querySelector(".vue.on"); if (v && v.dataset.p === "si" && ban() && !v.querySelector(":scope>.v-ban")) bandeau(); });
  const bandeau = () => { const v = E.querySelector(".vue.on"); if (!v) return; let bd = v.querySelector(":scope>.v-ban");
    if (v.dataset.p === "si" && !v._fondVu) { v._fondVu = 1; REMET.observe(v, { childList: true }); }
    const voulu = ban() && !!fondDuSite(), pret = voulu && FOND.nom === fondDuSite() && FOND.html;
    v.classList.toggle("v-avecban", !!pret);
    if (!pret) { if (bd) bd.remove(); if (voulu) prepareFond().then(() => { if (FOND.nom === fondDuSite()) bandeau(); }); return; }
    if (!bd) { bd = document.createElement("div"); bd.className = "v-ban"; bd.setAttribute("aria-hidden", "true"); v.prepend(bd); }
    if (bd.dataset.f !== FOND.nom) { bd.innerHTML = FOND.html; bd.dataset.f = FOND.nom; } };
  window.__fondHaut = () => { try { bandeau(); } catch (e) {} };   /* 23/12 : choisir-look.js, quand un look vient d'être posé (le fond a changé) */
  /* « Mon site » n'a plus le fond du site derrière tout l'écran : c'est le haut rosé partout (ou le bandeau ci-dessus) */
  msFond = function () { E.classList.remove("ms-f"); };

  /* ---------- 3 · le haut de chaque écran : quelques étoiles ✦ ---------- */
  const ET = { acc: [[-6, 58, 13], [58, 52, 9], [70, 8, 11]], ag: [[2, 150, 10]], cl: [[-4, 104, 10], [26, 150, 7]], si: [[0, 40, 14], [38, 84, 9]], re: [[0, 40, 14], [36, 84, 9]] };
  const etoiles = p => "";   /* 30/11 (Marie) : jamais d'étoile ✦ (symbole d'une appli concurrente) */
  const enHaut = (f, p, noeuds) => { const w = document.createElement("div"); w.className = "v-haut v-haut-" + p; const l = noeuds.filter(Boolean); if (!l.length) return;
    l[0].before(w); w.insertAdjacentHTML("beforeend", etoiles(p)); l.forEach(n => w.appendChild(n)); };

  /* ---------- 4 · Accueil ---------- */
  const vAcc = VUES.acc;
  /* 16/11 (Marie) : la cloche de l'accueil remplace le bandeau « X réservations en ligne depuis hier » */
  const CLOCHE = `<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z"/><path d="M10 20.5a2.1 2.1 0 0 0 4 0"/></svg>`;
  /* 16/11 (Marie) : la cloche montre aussi les rendez-vous annulés par les clientes (lien de l'e-mail de confirmation).
     Elle lit S.cloche (chargé à part, toutes semaines confondues) + S.rdv. Chaque ligne = un évènement { r, t (sa date), annul }. */
  /* 04/12 (corrections A-17) : la cloche montre ce qui est arrivé depuis sa dernière visite (au moins les dernières 24 h, au plus 14 jours) */
  const clocheDepuis = now => { let vu = 0; try { vu = +new Date(localStorage.getItem("loginail-cloche-vu") || 0) || 0; } catch (x) {} return new Date(Math.max(+now - 14 * 864e5, Math.min(+now - 864e5, vu))); };
  const clocheListe = now => { const h = clocheDepuis(now), m = new Map(); [...S.rdv, ...(S.cloche || [])].forEach(r => m.set(r.id, r)); const L = [];
    m.forEach(r => { if (r.statut === "annule" && r.annule_par === "cliente" && r.annule_le && new Date(r.annule_le) > h) L.push({ r, t: r.annule_le, annul: true });
      else if (r.source === "en_ligne" && r.cree_le && new Date(r.cree_le) > h) L.push({ r, t: r.cree_le, annul: false }); });
    return L.sort((a, b) => String(b.t).localeCompare(String(a.t))); };
  const clocheVu = () => { try { return new Date(localStorage.getItem("loginail-cloche-vu") || 0); } catch (x) { return new Date(0); } };
  const ilya = d => { const m = Math.max(1, Math.round((Date.now() - d) / 60000)); return m < 60 ? `il y a ${m} min` : m < 1440 ? `il y a ${Math.round(m / 60)} h` : `il y a ${Math.round(m / 1440)} jour${Math.round(m / 1440) > 1 ? "s" : ""}`; };
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-v-cloche]"); if (!b) return; e.stopPropagation();
    b.classList.remove("sonne"); const bd = b.querySelector(".v-badge"); if (bd) bd.remove(); b.setAttribute("aria-label", "Réservations en ligne");
    const n0 = new Date(), L = clocheListe(n0), dp = clocheDepuis(n0), hier = +n0 - dp < 864e5 + 6e4;
    try { localStorage.setItem("loginail-cloche-vu", n0.toISOString()); } catch (x) {}
    ouvre(`<h3>Réservations en ligne</h3><div class="sous">${hier ? "Depuis hier" : "Depuis " + JOURS[(dp.getDay() + 6) % 7].toLowerCase() + " " + dp.getDate() + " " + MOIS[dp.getMonth()]}</div>` + (L.length
      ? `<div class="liste v-liste v-cl-liste">${L.map(({ r, t, annul }) => { const d = new Date(r.debut);
          return `<div class="v-l${annul ? " v-annul" : ""}" data-rdv="${r.id}"><span class="v-h">${JOURS[(d.getDay() + 6) % 7].slice(0, 3).toLowerCase()}. ${d.getDate()}<br>${hh(d)}</span><div class="v-t">${esc(nomRdv(r))}<small>${annul ? `a annulé ${ilya(new Date(t))}${titreRdv(r) ? " · " + esc(titreRdv(r)) : ""}` : `${esc(titreRdv(r))}${titreRdv(r) ? " · " : ""}réservé ${ilya(new Date(t))}`}</small></div>${annul ? `<span class="v-p v-annule">Annulé</span>` : r.prix ? `<span class="v-p">${euros(r.prix)}</span>` : ""}</div>`; }).join("")}</div>`
      : `<div class="blanche vide"><b>Rien de nouveau</b><span>Aucune réservation ni annulation ${hier ? "depuis hier" : "depuis ta dernière visite"}.</span></div>`)); }, true);

  /* 21/11 (Marie, D68) : le carré de bienvenue, version A. Seulement tant qu'elle n'a pas appuyé sur « C'est noté » :
     mémorisé dans son compte (user_metadata.bienvenue_vue, donc aussi sur un 2e appareil) + dans le téléphone pour aller vite. */
  const bvCle = () => "loginail-bienvenue-" + ((S.user && S.user.id) || "");
  const bvVue = () => !!(S.user && S.user.user_metadata && S.user.user_metadata.bienvenue_vue) || lit(bvCle(), "") === "vue";
  let bvAnime = false;
  const BV = [["moi", "Prochain rendez-vous", "l’appeler ou lui écrire en un geste"], ["horloge", "Tes heures encore libres", "un rendez-vous en un appui"],
    ["cadeau", "Les anniversaires de tes clientes", "un petit mot qui fait plaisir"], ["cloche", "Les réservations de ton site", "dès qu’une cliente réserve en ligne"]];
  const IC_BV = { moi: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c1-4 4-6 7-6s6 2 7 6"/>', horloge: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    cadeau: '<path d="M5 11h14v9H5zM4 8h16v3H4zM12 8v12M12 8c-2-4-6-3-5 0M12 8c2-4 6-3 5 0"/>', cloche: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20h4"/>' };
  const bienvenue = () => { if (!S.user || bvVue()) return ""; const calme = bvAnime; bvAnime = true;
    return `<div class="v-bv${calme ? " calme" : ""}" role="region" aria-label="Bienvenue"><div class="v-bv-t">Bienvenue chez <em>toi</em></div><p>Ici, c’est ta journée. Chaque fois que tu ouvres l’appli, tu trouves :</p>${BV.map(([i, t, s]) => `<div class="v-bv-it"><span class="v-ico">${svg(IC_BV[i], 17)}</span><div>${t}<small>${s}</small></div></div>`).join("")}<button class="v-bv-ok" data-v-bv>C’est noté</button></div>`; };
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-v-bv]"); if (!b) return; e.stopPropagation(); e.preventDefault();
    ecrit(bvCle(), "vue"); if (S.user) { S.user.user_metadata = Object.assign({}, S.user.user_metadata, { bienvenue_vue: true });
      try { if (sb.auth && sb.auth.updateUser) sb.auth.updateUser({ data: { bienvenue_vue: true } }).catch(() => {}); } catch (x) {} }
    const c = b.closest(".v-bv"); if (!c) return; c.style.maxHeight = c.offsetHeight + "px"; c.offsetHeight; c.classList.add("parti");
    setTimeout(() => c.remove(), 450); }, true);

  VUES.acc = () => { const f = dom(vAcc()), now = new Date(), prenom = S.profil.prenom || "", salon = (S.profil && S.profil.nom_salon) || "votre salon";
    const ai = f.querySelector(".ai-b"), dem = [...f.querySelectorAll(".k")].find(k => /Pour bien démarrer/.test(k.textContent));
    const notif = f.querySelector('[data-su="notif-oui"]'), caisse = f.querySelector('[data-su="acc-caisse"]'), vide = f.querySelector(".vide2");
    const libres = [...f.querySelectorAll('[data-su="libre"]')].map(b => ({ m: b.dataset.m, t: ((b.parentElement.querySelector("div") || {}).firstChild || {}).textContent || "" }));
    const auj = S.rdv.filter(r => memeJour(new Date(r.debut), now) && r.statut !== "annule").sort((a, b) => a.debut.localeCompare(b.debut)), cli = auj.filter(r => r.cliente_id);
    const ici = cli.find(r => new Date(r.debut) <= now && new Date(r.fin) > now && r.statut === "prevu");
    const proch0 = cli.find(r => r !== ici && new Date(r.fin) > now && new Date(r.debut) > now && r.statut === "prevu");
    /* 04/12 (v9, Marie : la maquette partout) : la carte reste toujours là ; journée finie (plus personne aujourd'hui) → la 1re cliente du prochain jour */
    /* 04/12 (corrections A-01) : S.rdv ne garde que la semaine affichée + aujourd'hui et demain ; le samedi soir (ou avant un jour de repos, des vacances),
       la prochaine cliente est plus loin → on cherche aussi dans S.tous (tous ses rendez-vous, sans la fiche cliente : on la remet depuis S.clientes) */
    const tousF = (() => { const m = new Map(); (S.tous || []).forEach(r => m.set(r.id, r)); (S.rdv || []).forEach(r => m.set(r.id, r));
      return [...m.values()].map(r => r.clientes || !r.cliente_id ? r : Object.assign({}, r, { clientes: (S.clientes || []).find(c => c.id === r.cliente_id) || null })); })();
    const futur = !proch0 ? tousF.filter(r => r.cliente_id && r.statut === "prevu" && new Date(r.debut) > now && !memeJour(new Date(r.debut), now)).sort((a, b) => a.debut.localeCompare(b.debut))[0] : null;
    const proch = proch0 || futur, jourF = futur ? tousF.filter(r => r.cliente_id && r.statut !== "annule" && memeJour(new Date(r.debut), new Date(futur.debut))).sort((a, b) => a.debut.localeCompare(b.debut)) : null;
    const nouv = clocheListe(now), vu = clocheVu(), nonvu = nouv.filter(x => new Date(x.t) > vu).length;
    let h = `<div class="v-haut v-haut-acc">${etoiles("acc")}<div class="tete"><div><h1 style="--n:${(JOURS[(now.getDay() + 6) % 7] + " " + now.getDate() + " " + MOIS[now.getMonth()]).length}">${JOURS[(now.getDay() + 6) % 7]} <em>${now.getDate()} ${MOIS[now.getMonth()]}</em></h1></div><div class="v-btns"><button class="ai-b v-cloche${nonvu ? " sonne" : ""}" data-v-cloche aria-label="Réservations en ligne${nonvu ? " : " + nonvu + " nouvelle" + (nonvu > 1 ? "s" : "") : ""}">${CLOCHE}${nonvu ? `<span class="v-badge">${nonvu}</span>` : ""}</button>${ai ? ai.outerHTML : ""}</div></div>`;
    h += bienvenue();
    h += annivHaut(now, salon);
    if (proch) { const d = new Date(proch.debut), mn = Math.round((d - now) / 60000), tel = (proch.clientes && proch.clientes.telephone || "").replace(/\s/g, "");
      /* 02/12 (Marie) : « Première cliente » avant le 1er rendez-vous du jour, « Dernière cliente » pour le dernier, « Cliente du jour » s'il n'y en a qu'une (les annulés ne comptent pas) */
      const dm = new Date(now); dm.setDate(dm.getDate() + 1);
      const lab = futur ? (memeJour(d, dm) ? "Demain, ta 1re cliente" : `${JOURS[(d.getDay() + 6) % 7]} ${d.getDate()}, ta 1re cliente`) : cli.length === 1 ? "Cliente du jour" : proch === cli[0] ? "Première cliente" : proch === cli[cli.length - 1] ? "Dernière cliente" : "Prochaine cliente";
      h += `<div class="v-prochain${futur ? " v-demain" : ""}" data-rdv="${proch.id}"><div class="v-lab">${lab}</div><div class="v-grand"><b>${hh(d)}</b></div><div class="v-rond" data-debut="${esc(proch.debut)}" data-depuis="${new Date(Math.max(...cli.filter(r => r !== proch && r.statut !== "annule" && new Date(r.fin) <= d).map(r => +new Date(r.fin)), +d - 2 * 3600000)).toISOString()}" aria-label="dans ${mn >= 60 ? duree(mn) : mn + " min"}"><svg viewBox="0 0 100 100" aria-hidden="true"><g class="tr">${Array.from({ length: 24 }, (_, i) => { const a = i / 24 * 2 * Math.PI, s = Math.sin(a), c = Math.cos(a), r2 = i % 6 ? 41.5 : 39.8; return `<line class="${i % 6 ? "" : "g"}" x1="${(50 + 45 * s).toFixed(2)}" y1="${(50 - 45 * c).toFixed(2)}" x2="${(50 + r2 * s).toFixed(2)}" y2="${(50 - r2 * c).toFixed(2)}"/>`; }).join("")}</g><path class="p"/><circle class="bl" r="3.6"/></svg><div class="t"><b></b><small></small></div></div>
        <div class="v-cli"><span class="v-av">${esc(((proch.clientes && proch.clientes.prenom) || nomRdv(proch) || "?")[0].toUpperCase())}</span><div>${esc(nomRdv(proch))}<small>${esc(titreRdv(proch))}${proch.prix ? " · " + euros(proch.prix) : ""}</small></div></div>
        ${tel ? `<div class="v-actions"><button class="v-btn" data-href="tel:${esc(tel)}">Appeler</button><button class="v-btn plein" data-href="sms:${esc(tel)}">Message</button></div>` : ""}</div>`; }
    h += "</div>";
    { const cj = jourF || cli; if (cj.length) { const tot = cj.filter(r => r.statut !== "absente").reduce((s, r) => s + (+r.prix || 0), 0), fin = new Date(Math.max(...cj.map(r => +new Date(r.fin))));
      h += `<div class="v-chiffres"><div><b>${cj.length}</b><span>rendez-vous</span></div><div><b>${euros(Math.round(tot)) || "0 €"}</b><span>prévus</span></div><div><b>${hFin(fin)}</b><span>fin de journée</span></div></div>`; } }
    if (dem) { const c = dem.nextElementSibling; h += dem.outerHTML + (c ? c.outerHTML : ""); }
    if (ici) h += `<div class="k">En ce moment au salon</div><div class="v-maint" data-rdv="${ici.id}"><span class="v-pulse"></span><div>${esc(nomRdv(ici))}<small>${esc(titreRdv(ici))}</small></div><div class="v-jq">jusqu’à<br>${hh(new Date(ici.fin))}</div></div>`;
    if (libres.length) h += `<div class="k">Encore libre aujourd’hui</div><div class="v-creneaux">${libres.map(l => `<button class="v-cr" data-su="libre" data-m="${l.m}"><b>${esc(l.t.replace(/(\d+)h(\d\d)/g, "$1:$2"))}</b><span>+ Rendez-vous</span></button>`).join("")}</div>`;
    /* 24/11 nuit (Marie : « une fois ma journée passée, ça sert plus à rien… écris "pour demain" ») : journée finie → les clientes de demain */
    let liste = auj, titre = "Toute la journée", videDemain = false;
    { const HO = ((S.site && S.site.donnees && S.site.donnees.horaires) || ((typeof brouillon === "function" && brouillon()) || {}).horaires || [])[(now.getDay() + 6) % 7],
        mnH = t => +String(t).slice(0, 2) * 60 + +String(t).slice(3, 5), nowM = now.getHours() * 60 + now.getMinutes(),
        ferme = HO && HO.f ? mnH(HO.f) : null, der = cli.length ? Math.max(...cli.map(r => +new Date(r.fin))) : null;
      const finie = (der == null || +now >= der) && (ferme != null ? nowM >= ferme : der != null || HO === null);
      if (finie) { const dm = plusJours(new Date(now.getFullYear(), now.getMonth(), now.getDate()), 1), vus = new Map();
        (S.tous || []).concat(S.rdv || []).forEach(r => vus.set(r.id, r));
        liste = [...vus.values()].filter(r => memeJour(new Date(r.debut), dm) && r.statut !== "annule" && !(window.__estVerrou && __estVerrou(r))
            /* 29/11 (Marie) : dans « Demain », un simple créneau bloqué ne sert à rien → caché ; un moment avec une note (« seal »…) reste */
            && (r.cliente_id || ((r.titre || "").trim() && r.titre.trim() !== "Bloqué")))
          .map(r => r.clientes || !r.cliente_id ? r : Object.assign({}, r, { clientes: S.clientes.find(c => c.id === r.cliente_id) })).sort((x, y) => x.debut.localeCompare(y.debut));
        titre = `Demain · ${JOURS[(dm.getDay() + 6) % 7].toLowerCase()} ${dm.getDate()}`; videDemain = !liste.length; } }
    h += `<div class="k">${esc(titre)} <a data-go="ag">Planning ›</a></div>`;
    if (videDemain) h += `<div class="blanche vide2"><div class="t"><b>Pas de rendez-vous demain</b><span>Les réservations de ton site arrivent ici toutes seules.</span></div></div>`;
    else if (liste.length) { const auj = liste, L = S.accTout ? auj : auj.slice(0, 5);
      h += `<div class="liste v-liste">${L.map(r => { const d = new Date(r.debut), passe = new Date(r.fin) <= now || r.statut === "fini" || r.statut === "absente";
        return `<div class="v-l${passe ? " passe" : ""}${r.cliente_id ? "" : " bloc"}" data-rdv="${r.id}"><span class="v-h">${hh(d)}</span><div class="v-t">${esc(nomRdv(r))}${r.source === "en_ligne" ? '<span class="v-pastille">en ligne</span>' : ""}<small>${esc(titreRdv(r)) || (r.cliente_id ? "" : "Créneau bloqué")}${r.statut === "absente" ? " · absence" : ""}</small></div>${r.prix ? `<span class="v-p">${euros(r.prix)}</span>` : ""}</div>`; }).join("")}
        ${auj.length > 5 ? `<button class="acc-plus" data-su="acc-plus">${S.accTout ? "Voir moins" : "Voir les " + (auj.length - 5) + " autres rendez-vous"}</button>` : ""}</div>`; }
    else if (vide) h += vide.outerHTML;
    /* 25/11 (Marie) : les anniversaires ne sont plus en bas, ils sont tout en haut, au-dessus de « Prochaine cliente » (voir annivHaut) */
    if (caisse) { const on = caisse.classList.contains("on");
      h += `<div class="k">Ma caisse</div><div class="liste v-liste"><div class="v-l"><div class="v-t">Noter ce que j’encaisse<small>${on ? "Pratique si on te paie en espèces" : "Arrêtée : active-la pour suivre tes encaissements"}</small></div><button class="sw${on ? " on" : ""}" data-su="acc-caisse" aria-label="Utiliser la caisse"></button><button class="v-x" data-su="acc-caisse-x" aria-label="Masquer">×</button></div></div>`; }
    if (notif) h += notif.closest(".acc-caisse").outerHTML;
    return h; };

  /* ---------- 5 · Agenda ---------- */
  const vAg = VUES.ag, MOIS_C = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  VUES.ag = () => { const f = dom(vAg()), te = f.querySelector(".tete"), j = S.jour, L = S.lundi, F = plusJours(L, 6);
    const zone = te && te.lastElementChild && te.lastElementChild.tagName === "DIV" && te.lastElementChild.querySelector("button") ? te.lastElementChild : null;
    if (zone) { zone.removeAttribute("style"); zone.className = "v-ronds";
      zone.querySelectorAll(":scope>button").forEach(b => { if (b.dataset.a === "nouveau") return b.remove(); if (b.classList.contains("su-auj2")) return; b.removeAttribute("style"); b.classList.add("v-rondb"); });
      const aj = zone.querySelector(".su-auj2"); if (aj) zone.prepend(aj);   /* « Aujourd’hui » à gauche des deux ronds (Marie, 17/11) */
      const cg = zone.querySelector('[data-su="conges"]'); if (cg) cg.setAttribute("aria-label", "Bloquer un moment (congés)");
      const mo = zone.querySelector('[data-a="mois"]'); if (mo) mo.setAttribute("aria-label", "Choisir une date"); }
    const sm = te && te.querySelector("small"); if (sm) sm.textContent = sm.textContent.replace(/^./, c => c.toUpperCase());
    const ns = f.querySelector(".nav-sem span"); if (ns) ns.textContent = L.getMonth() === F.getMonth() ? `Du ${L.getDate()} au ${F.getDate()} ${MOIS[F.getMonth()]}` : `Du ${L.getDate()} ${MOIS[L.getMonth()]} au ${F.getDate()} ${MOIS[F.getMonth()]}`;
    if (ns && ns.parentElement.hasAttribute("data-ferme")) {
      if (L.getMonth() !== F.getMonth()) { const court = d => `${d.getDate()} ${MOIS_C[d.getMonth()]}`; ns.textContent = `Du ${court(L)} au ${court(F)}`; }   /* à cheval sur 2 mois : en court, pour tenir sur une ligne */
      ns.insertAdjacentHTML("beforeend", '<em class="v-ferme"> · Fermé ce jour</em>'); }
    f.querySelectorAll(".semaine button small").forEach(s => { if (s.textContent !== "auj.") s.textContent = s.textContent.toLowerCase() + "."; });
    const du = S.rdv.filter(r => memeJour(new Date(r.debut), j) && r.statut !== "annule" && r.cliente_id), tot = du.filter(r => r.statut !== "absente").reduce((s, r) => s + (+r.prix || 0), 0);
    const k = [...f.children].filter(x => x.classList.contains("k")).find(x => /rendez-vous/.test(x.textContent));
    if (k) k.textContent = `${JOURS[(j.getDay() + 6) % 7]} ${j.getDate()} · ${du.length} rendez-vous${tot ? " · " + euros(Math.round(tot)) : ""}`;
    f.querySelectorAll(".pap .pr[data-rdv]").forEach(el => { const r = S.rdv.find(x => x.id === el.dataset.rdv), st = el.querySelector("b strong"), sp = el.querySelector(":scope>span");
      if (st && sp) { const vide = !sp.textContent.trim(); st.textContent = st.textContent.replace(/\b0(\d):/g, "$1:"); if (vide) sp.prepend(st); else sp.prepend(st, " · "); }
      el.querySelectorAll(".en-ligne").forEach(x => { x.textContent = "en ligne"; });
      const tg = el.querySelector(".tagx"); if (tg && /^Fini$/.test(tg.textContent.trim())) { tg.remove(); el.classList.add("v-fini"); }
      if (r && !r.cliente_id) el.classList.add("v-bloc"); });
    const pap = f.querySelector(".pap"), now = new Date();
    if (pap && memeJour(j, now)) { const m = now.getHours() * 60 + now.getMinutes(); if (m >= OUV && m <= FERM) pap.insertAdjacentHTML("beforeend", `<div class="v-now" style="top:${(m - OUV) / 30 * R}px" aria-hidden="true"></div>`); }
    enHaut(f, "ag", [te, f.querySelector(".nav-sem"), f.querySelector(".semaine")]);
    return enTexte(f); };

  /* ---------- 6 · Clientes ---------- */
  const FILTRES = [["tout", "Toutes"], ["fid", "Fidèles"], ["partie", "Pas revenues depuis 2 mois"], ["anniv", "Anniversaire ce mois"]];
  const FIDELE = 3, DEUXMOIS = 61 * 864e5;
  const vis = c => (S.vis || {})[c.id] || { n: 0, der: "", proch: "" };
  const GARDE = { fid: c => vis(c).n >= FIDELE, partie: c => { const v = vis(c); return v.n > 0 && !v.proch && v.der && Date.now() - +new Date(v.der) > DEUXMOIS; },
    anniv: c => !!c.anniversaire && +String(c.anniversaire).slice(5, 7) === new Date().getMonth() + 1 };
  const info = c => { const v = vis(c), now = new Date(), n = v.n ? v.n + " visite" + (v.n > 1 ? "s" : "") : "";
    if (v.proch) { const d = new Date(v.proch), q = memeJour(d, now) ? "aujourd’hui " + hh(d) : "prochain rendez-vous le " + jourCourt(v.proch); return n ? n + " · " + q : q.charAt(0).toUpperCase() + q.slice(1); }
    if (!v.n) return "Aucune visite";
    const mois = Math.floor((now - new Date(v.der)) / (30.44 * 864e5)); if (mois >= 2) return `Dernière visite il y a ${mois} mois`;
    return n + (v.n >= FIDELE ? " · fidèle" : ""); };
  const vCl = VUES.cl;
  VUES.cl = () => { const tous = S.clientes, g = GARDE[S.tri]; let h;
    if (g) { S.clientes = tous.filter(g);
      if (S.tri === "anniv") S.clientes.sort((x, y) => String(x.anniversaire).slice(8, 10).localeCompare(String(y.anniversaire).slice(8, 10)));
      else S.clientes.sort((x, y) => (vis(x).der || "").localeCompare(vis(y).der || "")); }
    try { h = vCl(); } finally { S.clientes = tous; }
    const f = dom(h), te = f.querySelector(".tete");
    if (te) { const sm = te.querySelector("small"); if (sm) sm.textContent = `${tous.length} fiche${tous.length > 1 ? "s" : ""}`;
      const z = document.createElement("div"); z.className = "v-ronds"; const imp = te.querySelector('[data-s5="plusieurs"]'); if (imp) { imp.className = "v-rondb"; z.appendChild(imp); }
      z.insertAdjacentHTML("beforeend", `<button class="v-rondb plein" data-a="cli-nouv" aria-label="Ajouter une fiche">${svg(IC.plus, 20)}</button>`); te.appendChild(z); }
    [...f.children].filter(x => x.matches('.btn[data-a="cli-nouv"]')).forEach(b => b.remove());
    const lab = f.querySelector("label.cherche"), row = lab && lab.parentElement;
    if (row) { row.removeAttribute("style"); row.className = "v-cherche"; const tb = row.querySelector('[data-a="tri-menu"]'); if (tb) { tb.removeAttribute("style"); tb.className = "v-tri"; }
      }
    if (g && !S.cherche.trim()) { const v = f.querySelector(".blanche.vide"); if (v) v.outerHTML = S.tri === "partie" && !S.tous ? `<div class="blanche vide"><b>Un instant…</b><span>Tes visites arrivent.</span></div>`   /* 23/12 : le tri reste d’une ouverture à l’autre ; les visites pas encore lues, on ne dit pas « personne » */
        : `<div class="blanche vide"><b>Personne pour l’instant</b><span>Aucune cliente dans « ${(TRIS.find(x => x[0] === S.tri) || [, ""])[1]} ».</span></div>`; }
    const carte = f.querySelector(".carte");
    if (carte && S.tri === "az" && !S.cherche.trim()) { const k = carte.previousElementSibling; if (k && k.classList.contains("k")) k.remove();
      const frag = document.createDocumentFragment(); let cur = null;
      [...carte.children].forEach(r => { if (r.id && r.id.indexOf("L-") === 0 || !cur) { const l = r.id && r.id.indexOf("L-") === 0 ? r.id.slice(2) : "0", gr = document.createElement("div");
          gr.className = "v-groupe"; gr.id = "L-" + l; r.removeAttribute("id"); gr.innerHTML = `<div class="v-lettre">${l === "0" ? "#" : l}</div><div class="liste v-liste"></div>`; frag.appendChild(gr); cur = gr.lastChild; }
        cur.appendChild(r); });
      carte.replaceWith(frag); }
    else if (carte) { carte.classList.add("liste", "v-liste"); carte.removeAttribute("style"); }
    f.querySelectorAll(".cli[data-cli]").forEach(r => { const c = S.clientes.find(x => x.id === r.dataset.cli), em = r.querySelector(":scope>em");
      if (em) { em.className = "fl"; em.removeAttribute("style"); em.textContent = "›"; }
      if (c && (S.tri === "az" || S.tri === "partie")) { const sp = r.querySelector(".t span"); if (sp) sp.textContent = info(c); }
      /* 09/12 (Marie : « ça sert à rien ») : plus d'Insta à côté du nom, et en A à Z plus de petite ligne grise (« Pas encore venue », « 1 visite »…) ;
         seule « Nouvelle, a réservé en ligne » reste (egal-clientes.js) */
      if (c && (S.tri === "az" || S.tri === "fid")) r.classList.add("cl-seul");
      if (c && S.tri === "anniv") { const sp = r.querySelector(".t span"), d = new Date(String(c.anniversaire).slice(0, 10) + "T12:00"); if (sp && !isNaN(d)) sp.textContent = "Anniversaire le " + d.getDate() + " " + MOIS[d.getMonth()]; } });
    /* 21/11 (Marie) : tout en bas, combien de clientes en tout, et combien ne sont pas revenues depuis plus de 2 mois */
    if (tous.length && !S.cherche.trim()) { const p = tous.filter(GARDE.partie).length, z = document.createElement("div"); z.className = "v-total";
      z.textContent = `Tu as ${tous.length} fiche${tous.length > 1 ? "s" : ""} au total` + (p ? `, dont ${p} sans visite depuis plus de 2 mois.` : "."); f.appendChild(z); }
    enHaut(f, "cl", [te, row, f.querySelector(".v-filtres")]);
    return enTexte(f); };
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("[data-v-f]"); if (!b) return; e.stopPropagation();
    const x = b.parentElement.scrollLeft; S.vFiltre = b.dataset.vF === "tout" ? null : b.dataset.vF; rendu(); const n = E.querySelector(".vue.on .v-filtres"); if (n) n.scrollLeft = x; }, true);
  /* les lettres sur le côté : un appui sur une lettre y amène (24/12 : plus en glissant) */
  let IXV = null;
  /* 18/11 (Marie) : les lettres A-Z sont là dans TOUS les tris (A à Z, Vues récemment, Prochain rendez-vous…), toujours au milieu de l'écran.
     En A à Z, une lettre amène à son groupe ; dans les autres tris, à la 1re cliente de la liste dont le prénom commence par cette lettre. */
  const initiale = s => { const l = (String(s || "").trim().replace(/^@+/, "") || "#").normalize("NFD").replace(/[̀-ͯ]/g, "").charAt(0).toUpperCase(); return /[A-Z]/.test(l) ? l : "#"; };
  const cibles = () => { const v = E.querySelector('.vue.on[data-p="cl"]'); if (!v) return [];
    const gs = [...v.querySelectorAll(".v-groupe")]; if (gs.length) return gs.map(g => ({ el: g, l: g.id.slice(2) === "0" ? "#" : g.id.slice(2) }));
    return [...v.querySelectorAll(".cli[data-cli]")].map(el => { const c = S.clientes.find(x => x.id === el.dataset.cli); return { el, l: initiale(c ? c.prenom || c.nom : (el.querySelector(".t b") || el).textContent) }; }); };
  /* 24/12 (Marie : « il faut vraiment qu'elle appuie sur une lettre, et là ça descend ; pas en mode ça glisse, des fois je glisse sans faire exprès ») :
     remplace le doigt qui glisse (13/11) et le cran à chaque lettre (20/12). La bande des lettres laisse passer le doigt (pointer-events:none) :
     - glisser dessus = faire défiler la liste, comme partout ailleurs ;
     - un vrai appui (le doigt se lève sans avoir bougé de 8 px) = on va à la lettre, avec un petit cran dans l'appli iPhone ;
     - poser le doigt pour arrêter la liste qui file encore : rien.
     L'appui vise la lettre la plus proche qui a des clientes : les grises ne prennent plus l'appui. */
  const brancheIdx = ix => {
    const va = y => { const sp = [...ix.children], cs = cibles(); let s = null, dm = 1e9;
      sp.forEach(x => { if (x.classList.contains("x")) return; const r = x.getBoundingClientRect(), d = Math.abs(y - (r.top + r.bottom) / 2); if (d <= dm) { dm = d; s = x; } });
      const ci = s && cs.find(z => z.l === s.dataset.l), vu = E.querySelector(".vue.on"); if (!ci || !vu) return;
      clearTimeout(fin); sp.forEach(x => x.classList.toggle("on", x === s)); fin = setTimeout(() => s.classList.remove("on"), 320);
      /* la lettre s'arrête juste sous la bande du haut ; si la recherche était là, elle s'en va (plus-fin.js, 24/12) */
      const rv = vu.getBoundingClientRect(), z = rv.height / (vu.offsetHeight || rv.height) || 1;   /* z : sur ordinateur, le téléphone est rapetissé pour tenir dans l'écran */
      vu.scrollTop += (ci.el.getBoundingClientRect().top - rv.top) / z - 70;
      const c = window.Capacitor, h = c && c.isNativePlatform && c.isNativePlatform() && c.Plugins && c.Plugins.Haptics; if (h) try { h.impact({ style: "LIGHT" }); } catch (e) {} };
    let fin = 0, p = null, bouge = 0, avale = 0;
    const dessus = e => { if (ix.hidden || !ix.isConnected || !ix.offsetWidth || !(e.target.closest && e.target.closest('.vue.on[data-p="cl"]'))) return false;
      const r = ix.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; };
    addEventListener("scroll", e => { if (e.target && e.target.classList && e.target.classList.contains("vue")) { bouge = performance.now(); p = null; } }, true);
    addEventListener("pointerdown", e => { p = e.isPrimary && !e.button && performance.now() - bouge > 120 && dessus(e) ? { x: e.clientX, y: e.clientY } : null; }, true);
    addEventListener("pointermove", e => { if (p && Math.hypot(e.clientX - p.x, e.clientY - p.y) > 8) p = null; }, true);
    addEventListener("pointercancel", () => { p = null; }, true);
    addEventListener("pointerup", e => { if (!p) return; const y = p.y; p = null; avale = performance.now(); va(y); }, true);
    /* l'appui a servi à la lettre : il n'ouvre pas aussi ce qui est dessous */
    addEventListener("click", e => { if (avale && performance.now() - avale < 500) { avale = 0; e.preventDefault(); e.stopImmediatePropagation(); } }, true); };
  const indexLettres = () => { const v = E.querySelector('.vue.on[data-p="cl"]');
    if (!IXV || !IXV.isConnected) { if (!E.querySelector(".ong")) return; IXV = document.createElement("div"); IXV.className = "v-idx"; IXV.setAttribute("aria-hidden", "true"); E.appendChild(IXV); brancheIdx(IXV); }
    const cs = cibles(), on = !!v && S.tri === "az" && !S.cherche.trim() && cs.length > 0;   /* 11/12 : les lettres seulement en A à Z (dans un tri, elles ne menaient à rien) */ IXV.hidden = !on; if (!on) return;
    const ls = [...new Set(cs.map(z => z.l))], tout = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").concat(ls.includes("#") ? ["#"] : []), cle = ls.sort().join("");
    if (IXV.dataset.k !== cle) { IXV.dataset.k = cle; IXV.innerHTML = tout.map(l => `<span data-l="${l}"${ls.includes(l) ? "" : ' class="x"'}>${l}</span>`).join(""); }
    placeIdx(); };
  /* 05/12 (Marie : « l'alphabet commence trop haut ; sur l'iPhone il est tout le temps au milieu ») : avant, on se repérait sur une rangée
     de filtres qui n'existe plus, donc A touchait la recherche. Maintenant, comme les Contacts de l'iPhone : les lettres sont au milieu
     de la liste qu'on VOIT, entre le bas de la recherche (ou la petite barre du titre quand on a défilé) et la barre du bas.
     Elles suivent le haut qui rétrécit pendant qu'on défile (sans retard), puis ne bougent plus. Leur taille reste la même
     (calculée tout en haut, là où il y a le moins de place) ; elles se serrent seulement si l'écran est petit. */
  const placeIdx = () => { if (!IXV || IXV.hidden || !IXV.isConnected) return; const v = E.querySelector('.vue.on[data-p="cl"]'); if (!v) return;
    const er = E.getBoundingClientRect(), z = er.height / (E.offsetHeight || er.height) || 1, c = v.querySelector(".v-cherche"), b = E.querySelector(".gi-bande"), o = E.querySelector(".ong");
    const bande = b ? b.getBoundingClientRect().height / z : 52, bas = ((o ? o.getBoundingClientRect().top : er.bottom) - er.top) / z - 10;
    const cb = c ? (c.getBoundingClientRect().bottom - er.top) / z : bande, haut = Math.max(cb, bande) + 10;
    const n = IXV.children.length || 1;
    if (v.scrollTop < 2 || !IXV._lh || IXV._n !== n) { IXV._n = n; IXV._lh = Math.max(9, Math.min(15, (bas - Math.max(c ? (c.getBoundingClientRect().bottom - er.top) / z + v.scrollTop : bande, bande) - 10 - 16) / n)); }
    IXV.style.top = Math.round((haut + bas) / 2) + "px"; IXV.style.setProperty("--lh", IXV._lh.toFixed(1) + "px"); };
  let rafIdx = 0;
  document.addEventListener("scroll", e => { const t = e.target; if (t && t.classList && t.classList.contains("vue") && t.dataset.p === "cl" && !rafIdx) rafIdx = requestAnimationFrame(() => { rafIdx = 0; placeIdx(); }); }, true);
  addEventListener("resize", () => requestAnimationFrame(placeIdx));

  /* 18/11 : les visites du mois de son site (une lecture toutes les 5 minutes au plus) */
  let VIS = null, VIS_T = 0;
  const visites = () => { if (window.SB_DEMO) return { visite: 312, reserver: 48, src: { google: 140, instagram: 61 } };
    if (Date.now() - VIS_T > 300000) { VIS_T = Date.now(); const d = new Date(), de = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-01`;
      sb.rpc("mes_visites", { depuis: de }).then(({ data, error }) => { if (error || !Array.isArray(data)) return; const o = { visite: 0, reserver: 0, src: {} };
        data.forEach(x => { o[x.quoi] = (o[x.quoi] || 0) + +x.n; if (x.quoi === "visite") o.src[x.source] = (o.src[x.source] || 0) + +x.n; });
        const avant = JSON.stringify(VIS); VIS = o; if (avant !== JSON.stringify(o) && S.onglet === "si" && !E.classList.contains("fe")) rendu(); }).catch(() => {}); }
    return VIS; };
  /* ---------- 7 · Mon site ---------- */
  const LIG = { style: IC.style, perso: IC.perso, charms: IC.charms, "ms-presta": IC.presta, "ms-photos": IC.photos, "ms-salon": IC.salon, "ms-horaires": IC.horloge, "ms-adresse": IC.adresse, "ms-apropos": IC.apropos, "ms-photo": IC.moi, "ms-bon": IC.bon, "ms-legal": IC.bon, bio: IC.lien, site: IC.globe };
  const icones = () => E.querySelectorAll('.vue.on[data-p="si"] .ligne').forEach(l => { const k = l.dataset.v || l.dataset.a; if (LIG[k] && !l.querySelector(".v-ico")) l.insertAdjacentHTML("afterbegin", `<span class="v-ico">${svg(LIG[k])}</span>`); });
  new MutationObserver(() => { if (S.onglet === "si") icones(); }).observe(E, { childList: true, subtree: true });
  const vSi = VUES.si;
  VUES.si = () => { const f = dom(vSi()), b = brouillon() || {}, s = S.site, te = f.querySelector(".tete"), now = new Date();
    if (te) { const sm = te.querySelector("small"), h1 = te.querySelector("h1"); if (sm) sm.innerHTML = s && s.en_ligne ? `<span class="v-enligne">En ligne</span> · ${esc(s.slug)}` : "Pas encore en ligne"; if (h1) h1.textContent = "Mon site"; }
    const ap = f.querySelector(".ms2-apercu");
    if (ap) { const ph = (ap.querySelector(".ms2-photo") || { style: {} }).style.backgroundImage || "", nom = b.nom || S.profil.nom_salon || "Mon salon";
      const nv = dom(`<div class="v-apercu"><div class="v-img" data-ms2="voir" role="button" aria-label="Voir mon site"><div class="v-nomsite">${esc(nom)}</div></div><div class="v-bas"><div class="v-voir" data-ms2="voir">Voir mon site<small>Comme tes clientes le voient</small></div>${s && s.en_ligne ? '<button class="v-btn" data-v-partage>Partager</button>' : ""}</div></div>`);
      if (ph && !/url\(["']?["']?\)/.test(ph)) nv.querySelector(".v-img").style.backgroundImage = ph; else nv.querySelector(".v-img").classList.add("sans");
      ap.replaceWith(nv); }
    const pe = f.querySelector('.btn[data-ms2="nouveau"]'); if (pe) { pe.removeAttribute("style"); pe.classList.add("v-large"); }
    const chiffres = [], resa = (S.tous || []).filter(r => r.source === "en_ligne" && r.cree_le && new Date(r.cree_le).getMonth() === now.getMonth() && new Date(r.cree_le).getFullYear() === now.getFullYear()).length;
    if (s) chiffres.push([resa, "réservation" + (resa > 1 ? "s" : "") + " en ligne ce mois"]);
    if (b.note) chiffres.push([String(Math.round(b.note * 10) / 10).replace(".", ","), "sur Google" + (b.nbAvis ? " · " + b.nbAvis + " avis" : "")]);
    if (s && s.en_ligne && visites() && chiffres.length && /réservation/.test(chiffres[0][1])) chiffres.shift();   /* les réservations sont dans « Ce mois sur ton site » : pas deux fois */
    if (chiffres.length && pe) pe.insertAdjacentHTML("afterend", `<div class="v-chiffres v-c${chiffres.length}">${chiffres.map(c => `<div><b>${c[0]}</b><span>${c[1]}</span></div>`).join("")}</div>`);
    /* 18/11 (Marie : « Visites ce mois », version maison) : le chemin du mois — visites → « Réserver » → réservations, et d'où viennent les visites.
       Compté sans cookie par le site public (serveur/sql/22-visites.sql) ; ici on lit seulement les chiffres de SON site. */
    if (s && s.en_ligne && pe) { const V = visites(); const c = f.querySelector(".v-chiffres") || pe;
      if (V) { const src = [["google", "Google"], ["instagram", "Instagram"], ["tiktok", "TikTok"], ["facebook", "Facebook"]].map(x => [V.src[x[0]] || 0, x[1]]).filter(x => x[0]).sort((x, y) => y[0] - x[0]).slice(0, 2);
        c.insertAdjacentHTML("afterend", `<div class="v-chemin"><div class="v-ch-k">Ce mois sur ton site</div><div class="v-ch-l"><div><b>${V.visite}</b><span>visite${V.visite > 1 ? "s" : ""}</span></div><i>›</i><div><b>${V.reserver}</b><span>ont touché « Réserver »</span></div><i>›</i><div><b>${resa}</b><span>réservation${resa > 1 ? "s" : ""}</span></div></div>${V.visite ? (src.length ? `<div class="v-ch-s">dont ${src.map(x => x[0] + " visite" + (x[0] > 1 ? "s" : "") + (/^[AEIOU]/.test(x[1]) ? " d’" : " de ") + x[1]).join(" · ")}</div>` : "") : `<div class="v-ch-s">Les visites se comptent depuis le 18 novembre.</div>`}</div>`); } }
    f.querySelectorAll(".ligne").forEach(l => { const k = l.dataset.v || l.dataset.a; if (LIG[k] && !l.querySelector(".v-ico")) l.insertAdjacentHTML("afterbegin", `<span class="v-ico">${svg(LIG[k])}</span>`);
      if (k === "perso") { const sp = l.querySelector(".t span"); if (sp) sp.textContent = sp.textContent.replace(/^La forme, le fond, les couleurs, l’écriture · /, ""); } });
    enHaut(f, "si", [te, f.querySelector(".v-apercu"), pe]);
    return enTexte(f); };
  document.addEventListener("click", async e => { const p = e.target.closest && e.target.closest("[data-v-partage]"); if (!p) return; e.stopPropagation();
    const st = S.site; if (!st || !st.en_ligne || !st.slug) return dit("Mets d’abord ton site en ligne");
    const url = lienDuSite(st),   /* 18/11 : la page du salon (son nom et sa photo dans l'aperçu du lien) */ nom = (brouillon() || {}).nom || S.profil.nom_salon || "Mon site";
    if (navigator.share) { try { await navigator.share({ title: nom, url }); return; } catch (x) { if (x && x.name === "AbortError") return; } }
    try { await navigator.clipboard.writeText(url); dit("Lien copié ✓"); } catch (x) { dit("Impossible de copier, réessaie"); } }, true);

  /* ---------- 8 · Réglages : seul le dessin change (mêmes rubriques, même ordre, mêmes mots) ---------- */
  const vRe = VUES.re;
  VUES.re = () => { const f = dom(vRe()), t = teinte(), te = f.querySelector(".tete");
    const premier = [...f.children].find(x => x.classList.contains("k"));
    const mon = dom(`<div class="k">Mon appli</div><div class="liste"><div class="ligne v-teinte"><span class="s5-ic">${svg(IC.goutte, 17)}</span><div class="t">Nuancier de mon appli<span>${t.nom}</span></div>
      <div class="v-ronds-t" role="radiogroup" aria-label="Nuancier de mon appli">${T.map(x => `<button role="radio" data-v-t="${x.id}" aria-checked="${x.id === t.id}" aria-label="${x.nom}" title="${x.nom}" class="${x.id === t.id ? "on" : ""}" style="background:linear-gradient(135deg,${x.rose} 50%,${x.acc} 50%)"></button>`).join("")}</div></div>
      <div class="ligne"><span class="s5-ic">${svg(IC.fond, 17)}</span><div class="t">Afficher mon fond en haut</div><button class="sw${ban() ? " on" : ""}" data-v-ban aria-label="Afficher mon fond en haut"></button></div></div>`);
    if (premier) premier.before(mon); else f.appendChild(mon);
    const ajIc = (sel, d) => { const b = f.querySelector(sel), l = b && b.closest(".ligne"); if (l && !l.querySelector(".s5-ic")) l.insertAdjacentHTML("afterbegin", `<span class="s5-ic">${svg(d, 17)}</span>`); };
    ajIc('[data-su="ag-hor"]', IC.horloge); ajIc('[data-su="notif-sw"]', IC.cloche);
    const sup = f.querySelector('.ligne[data-a="suppr"]'); if (sup) sup.classList.add("v-danger");
    /* 01/12 (D183) : la carte de fidélité d'exemple (« E · les ronds, en doux ») est posée par modules/cartes.js (plus de carte foncée ni d'étoile) */
    enHaut(f, "re", [te]);
    return enTexte(f); };
  document.addEventListener("click", e => { const t = e.target.closest && e.target.closest("[data-v-t]");
    if (t) { e.stopPropagation(); if (t.dataset.vT === teinte().id) return; ecrit("loginail-appli-teinte", t.dataset.vT); poseTeinte(); rendu(); iconePlusTard();
      try { E.animate([{ opacity: .55 }, { opacity: 1 }], { duration: 260, easing: "ease-out" }); } catch (x) {} return; }
    const bb = e.target.closest && e.target.closest("[data-v-ban]");
    if (bb) { e.stopPropagation(); const on = !ban(); ecrit("loginail-appli-bandeau", on ? "oui" : "non");
      if (on && !fondDuSite()) dit("Choisis d’abord un fond pour ton site, dans Mon site");
      else if (on) prepareFond().then(() => { if (FOND.nom !== fondDuSite()) dit("Ton fond ne peut pas encore s’afficher dans l’appli"); });
      rendu(); } }, true);

  /* ---------- 9 · après chaque dessin : le bouton « + » de l'agenda, le bandeau, les lettres ---------- */
  let FAB = null;
  const fab = () => { if (!E.querySelector(".ong")) return;
    if (!FAB || !FAB.isConnected) { FAB = document.createElement("button"); FAB.className = "v-fab"; FAB.dataset.a = "nouveau"; FAB.setAttribute("aria-label", "Nouveau rendez-vous"); FAB.innerHTML = svg(IC.plus, 20); E.appendChild(FAB); }
    FAB.hidden = S.onglet !== "ag";
    /* 10/12 (Marie : « le rond Partager mes dispos, mets-le plutôt en bas à gauche, de la même taille que le + ») : il quitte les ronds du haut
       du Planning (caché en CSS, agenda-vues.js) et se pose en bas à gauche, en face du « + » ; même toucher (data-md="ouvre", mes-dispos.js) */
    if (!MDB || !MDB.isConnected) { MDB = document.createElement("button"); MDB.className = "md-bas"; MDB.dataset.md = "ouvre"; MDB.setAttribute("aria-label", "Partager mes dispos");
      MDB.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/></svg>'; E.appendChild(MDB); }
    MDB.hidden = S.onglet !== "ag"; };
  let MDB = null;
  const r0 = rendu;
  /* 18/11 (Marie : « l'agenda ne doit bouger ni en haut ni en bas ») : le haut et la barre du bas restent en place, seules les heures défilent.
     On garde l'endroit où elle en était ; la 1re fois, on se place juste avant maintenant (ou avant le 1er rendez-vous). */
  E.addEventListener("scroll", e => { const p = e.target; if (p.classList && p.classList.contains("pap")) S.papY = p.scrollTop; }, true);
  /* 18/11 (Marie, version C « le mix », choisie après la table ronde) : la journée de la prothésiste remplit l'écran toute seule.
     Une heure fait entre 40 px (minimum lisible) et 60 px ; 9 h – 18 h tient sans glisser sur un iPhone. Un rendez-vous court tient sur une ligne
     (heure de début · prestation), et un espace en bas pour que le « + » ne cache jamais le dernier rendez-vous. */
  const ajuste = p => { if (p.dataset.k) return; const n = p.querySelectorAll(".pl").length / 2 || 1, place = p.clientHeight - (parseFloat(getComputedStyle(p).paddingBottom) || 50);   /* la place laissée sous le « + » */
    /* 22/11 : un jour avec un rendez-vous de moins de 30 min, une heure fait 72 px (15 min = une ligne lisible) */
    const prs = [...p.querySelectorAll(".pr")], debuts = prs.filter(x => !x.classList.contains("barre")).map(x => parseFloat(x.style.top)), court = prs.some(x => parseFloat(x.style.height) < R - .1);
    const k = court ? 72 / 60 : Math.max(40 / 60, Math.min(1, place / (n * 60))); p.dataset.k = k.toFixed(3); p.style.setProperty("--plh", (R * k).toFixed(2) + "px");
    p.querySelectorAll(".pr,.v-now").forEach(x => { const t0 = parseFloat(x.style.top), h0 = parseFloat(x.style.height);
      if (!isNaN(t0)) x.style.top = (t0 * k).toFixed(1) + "px";
      if (!isNaN(h0)) { const libre = Math.min(Infinity, ...debuts.filter(v => v > t0 + .1).map(v => (v - t0) * k));   /* 22/11 : jamais agrandi par-dessus le suivant */
        const h = Math.max(h0 * k, Math.min(24, libre)); x.classList.toggle("v-mini", h < 22); x.style.height = h.toFixed(1) + "px";
        x.classList.toggle("v-deux", x.classList.contains("pr") && h >= 34 && h < 49.5);   /* 24/12 : trop bas pour 3 lignes (egal-planning.js) ; 26/12 (Marie : « il faut qu'on voie qu'est-ce que c'est comme rendez-vous ») : dès 34 points (une heure), la prestation est dessous */
        if (x.classList.contains("pr") && h < 49.5) { const st = x.querySelector("strong"); if (st) st.textContent = st.textContent.replace(/^\s*(\d{1,2}:\d{2})\s*[–—-]\s*\d{1,2}:\d{2}/, "$1"); }
        if (x.classList.contains("pr") && h < 34) { x.classList.add("v-une"); const st = x.querySelector("strong"); if (st) st.textContent = st.textContent.replace(/^\s*(\d{1,2}:\d{2})\s*[–—-]\s*\d{1,2}:\d{2}/, "$1"); } } }); };
  window.__agAjuste = ajuste;   /* pour la journée voisine (jour-glisse.js) */
  const heures = () => { const p = E.querySelector('.vue.on[data-p="ag"] .pap'); if (!p) return; ajuste(p);
    if (S.papY == null) { const n = p.querySelector(".v-now"), r = p.querySelector(".pr");
      /* 19/12 soir (Marie : « elle voit les 3 d'un coup ») : une pro qui démarre (clientes d'exemple, exemples.js) : aujourd'hui s'ouvre à 8 h */
      const l8 = typeof window.exemplesActifs === "function" && window.exemplesActifs() && S.jour && new Date(S.jour).toDateString() === new Date().toDateString() && p.querySelector('.pl[data-m="480"]');
      S.papY = Math.max(0, l8 ? l8.offsetTop - 8 : (n ? n.offsetTop - 90 : r ? r.offsetTop - 30 : 0)); }
    p.scrollTop = S.papY; };
  rendu = function () { r0.apply(this, arguments); try { fab(); bandeau(); indexLettres(); heures(); } catch (e) { console.warn(e); } };

  /* ---------- 10 · le dessin ---------- */
  const st = document.createElement("style");
  st.textContent = `
:root{--v-trait:rgba(30,28,27,.09);--v-encre:var(--v-fonce,#1E1C1B)}
.ecran#E{background:var(--v-c)}
/* le haut rosé : peint sur la page elle-même, il défile avec elle */
#E .vue{background:radial-gradient(470px 330px at 88% 0,var(--v-h1),transparent 70%) no-repeat,linear-gradient(180deg,var(--v-h2) 0,var(--v-c) 380px) 0 0/100% 380px no-repeat;background-color:var(--v-c);background-attachment:local,local}
#E .v-haut{position:relative;padding-bottom:24px}
#E .v-haut+.k{margin-top:8px}
#E .hors:not(.on){visibility:hidden}
#E .v-et{position:absolute;color:var(--v-acc);opacity:.55;line-height:1;pointer-events:none;z-index:0}
#E .v-haut>*:not(.v-et){position:relative;z-index:1}
#E .v-ban{position:absolute;left:0;right:0;top:0;height:calc(max(62px,env(safe-area-inset-top) + 40px) + 96px);overflow:hidden;z-index:0;pointer-events:none;-webkit-mask-image:linear-gradient(180deg,#000 62%,transparent);mask-image:linear-gradient(180deg,#000 62%,transparent)}
#E .v-ban .f100,#E .v-ban .tuile{position:absolute!important;inset:0;width:100%!important;height:100%!important;border-radius:0!important}
#E .v-avecban>*:not(.v-ban){position:relative;z-index:1}
#E .v-avecban>.v-haut{z-index:5}   /* 18/11 (bug de Marie) : avec le fond en haut, le mois et le menu de tri passaient sous la liste des heures */
#E .v-avecban .v-et{display:none}
/* 05/12 (Marie : « un carré qui se forme derrière, ça sert à rien ») : plus de boîte blanche floutée derrière le titre quand le fond est affiché */
/* les titres : écrits normalement, Cormorant pour le grand titre */
#E .tete{align-items:flex-end;margin-bottom:0;gap:10px}
#E .tete small{font-size:13px;letter-spacing:0;text-transform:none;color:var(--gris)}
#E .tete h1{font:650 38px/1.05 LoginailTitre,Jost,sans-serif;margin:2px 0 0;letter-spacing:-.01em;color:var(--v-encre)}   /* 28/11 (D148, Marie) : Literata italique (88 % de taille via polices.css) à la place d'Italiana */
#E .tete h1 em{font-style:normal;color:var(--v-acc)}
#E .v-haut-acc .tete h1 em{color:inherit}   /* 29/11 (D165, Marie : « je voulais qu'il soit noir, pas qu'il change de couleur ») : la date de l'Accueil reste foncée, dans toutes les couleurs */
#E .v-btns{display:flex;gap:8px;flex:none}#E .v-cloche{position:relative}#E .v-cloche svg{transform-origin:50% 12%}
#E .v-badge{position:absolute;top:-4px;right:-4px;min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:var(--v-acc);color:#fff;font:500 11px/19px Jost,sans-serif;text-align:center;box-shadow:0 0 0 2px #fff}
#E .v-cloche.sonne svg{animation:v-sonne .9s .35s ease-in-out 2}
@keyframes v-sonne{0%,100%{transform:rotate(0)}15%{transform:rotate(14deg)}30%{transform:rotate(-11deg)}45%{transform:rotate(7deg)}60%{transform:rotate(-4deg)}75%{transform:rotate(2deg)}}
@media (prefers-reduced-motion:reduce){#E .v-cloche.sonne svg{animation:none}}
#E .v-bv{position:relative;z-index:1;background:#fff;border-radius:24px;padding:20px 18px 16px;margin:18px 0 4px;box-shadow:0 18px 40px -26px color-mix(in srgb,var(--v-acc) 70%,#000);overflow:hidden;transition:opacity .22s ease,transform .22s ease,max-height .3s ease .12s,margin .3s ease .12s,padding .3s ease .12s;animation:vBvMonte .45s cubic-bezier(.2,.8,.2,1) .15s both}
#E .v-bv-t{font:500 26px/1.1 LoginailTitre,Jost,sans-serif;color:var(--v-fonce)}#E .v-bv-t em{font-style:italic;color:var(--v-acc)}
#E .v-bv p{font-size:13.5px;color:var(--v-doux,#776D64);margin:6px 0 12px;line-height:1.45}
#E .v-bv-it{display:flex;align-items:center;gap:12px;padding:8px 0;font-size:14px;line-height:1.3;animation:vBvVient .35s ease both}
#E .v-bv-it small{display:block;font-size:12px;color:var(--v-doux,#776D64);margin-top:1px}#E .v-bv .v-ico{width:34px;height:34px;border-radius:11px}
#E .v-bv-it:nth-of-type(1){animation-delay:.45s}#E .v-bv-it:nth-of-type(2){animation-delay:.55s}#E .v-bv-it:nth-of-type(3){animation-delay:.65s}#E .v-bv-it:nth-of-type(4){animation-delay:.75s}
#E .v-bv-ok{display:block;width:100%;height:44px;border-radius:14px;border:0;background:var(--v-acc,#B5475E);color:#fff;font:inherit;font-size:14px;margin-top:12px;cursor:pointer;transition:transform .12s}#E .v-bv-ok:active{transform:scale(.97)}
#E .v-bv.calme,#E .v-bv.calme .v-bv-it{animation:none}
#E .v-bv.parti{opacity:0;transform:scale(.96);max-height:0!important;margin:0;padding-top:0;padding-bottom:0}
@keyframes vBvMonte{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}@keyframes vBvVient{from{opacity:0;transform:translateX(-8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){#E .v-bv,#E .v-bv-it{animation:none}}
#E .v-cl-liste .v-h{line-height:1.3;font-size:12.5px;white-space:nowrap;width:auto;min-width:54px}
#E .v-cl-liste .v-annul .v-h{text-decoration:line-through;opacity:.55}#E .v-cl-liste .v-annule{font-size:12.5px;color:#A04A4A}
#E .v-haut-acc .tete{container-type:inline-size}#E .v-haut-acc .tete h1{white-space:nowrap;font-size:min(38px,calc((100cqw - 104px) / (var(--n, 21) * .56)))}
/* 29/11 (Marie : « la cloche et le point d'interrogation plus petits, l'un au-dessus de l'autre, pas à côté ») : 34 px, en colonne ;
   la date gagne la place d'un bouton (100cqw - 50px au lieu de - 112px) */
/* 01/12 (Marie : « au final, la cloche et le ? côte à côte, et de la même taille que les autres ronds ») : on remet en ligne, taille normale (42 px comme Agenda, Clientes…) */
#E .v-haut-acc .v-btns{flex-direction:row;gap:8px;align-self:flex-start}
#E .v-haut-acc .v-btns .ai-b{width:40px;height:40px}   /* comme les ronds de Clientes */
#E .v-haut-acc .v-badge{top:-5px;right:-6px;min-width:16px;height:16px;padding:0 4px;font-size:10px;line-height:16px}   /* 28/11 (D148) : Literata italique est plus large qu'Italiana (.48 -> .56 par lettre) : le titre ne pousse plus la cloche */
#E :is(.k,.lab,.lab2,.fi-k,.form label,.noire small,.fi-noire small,.fi-t3 small,.su-t3 small,.su-b2 small,.k-tot span,.rv-note b,.su-auj2 small,.fi-fid .ht small,.abo small,.deco,.btn,.semaine button small,.tete small){text-transform:none!important;letter-spacing:0!important}
#E .k{font-size:13px;font-weight:400;color:var(--gris);margin:26px 0 10px}
#E .k a{font-size:13px;color:var(--v-fonce);text-decoration:none}
#E :is(.lab,.lab2,.fi-k){font-size:13px;color:var(--gris)}
#E :is(.su-t3 small,.su-b2 small,.noire small,.fi-noire small,.fi-t3 small){font-size:12.5px;font-weight:400}
/* listes blanches arrondies 20 px, trait fin */
#E :is(.liste,.carte,.su-carte){background:#fff;border-radius:20px;border:1px solid var(--v-trait);padding:2px 16px;box-shadow:none}
#E .ligne{min-height:56px;font-size:15px;border-bottom-color:var(--v-trait)}
#E .ligne .t span{font-size:12.5px;color:var(--gris);margin-top:1px}
#E .ligne .fl{color:#C4BAB1}
#E .s5-ic,#E .v-ico{flex:none;width:36px;height:36px;border-radius:12px;background:var(--v-rose);color:var(--v-acc);display:grid;place-items:center;margin-right:0}
#E .s5-ic svg,#E .v-ico svg{width:18px;height:18px}
#E .blanche{border-radius:20px;border:1px solid var(--v-trait)}
/* boutons : un seul foncé par zone, arrondis 14 px, écrits normalement */
#E .btn{height:48px;border-radius:14px;background:var(--v-acc,#B5475E);color:#fff;font-size:15px;font-weight:400}
#E .btn.clair{background:var(--v-rose);color:var(--v-fonce)}
#E .sw{background:#D9D2CB}#E .sw.on{background:var(--v-acc,#B5475E)}
#E .v-btn{height:44px;border-radius:14px;border:0;background:var(--v-rose);color:var(--v-fonce);font:inherit;font-size:14px;padding:0 16px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;transition:transform .12s}
#E .v-btn.plein{background:var(--v-acc,#B5475E);color:#fff}
#E .v-btn.petit{height:36px;padding:0 14px;font-size:13px;margin-left:auto;flex:none}
#E :is(.v-btn,.btn,.v-rondb,.v-cr,.v-fab,.v-filtres button,.v-ronds-t button):active{transform:scale(.96)}
#E .v-rondb{width:42px;height:42px;border-radius:50%;border:0;background:#fff;display:grid;place-items:center;padding:0;flex:none;color:var(--v-fonce);box-shadow:0 6px 16px -10px rgba(120,40,55,.5);cursor:pointer;transition:transform .12s}
#E .v-rondb.plein{background:var(--v-acc,#B5475E);color:#fff}
#E .v-rondb svg{width:20px;height:20px}
#E .v-ronds{display:flex;gap:8px;position:relative;flex:none}
#E .ai-b{width:42px;height:42px;box-shadow:0 6px 16px -10px rgba(120,40,55,.5);color:var(--v-fonce)}
/* la barre du bas : collée en bas, fond flouté, l'onglet choisi en brun foncé */
#E .ong.o1{left:0!important;right:0!important;bottom:0!important;height:auto;min-height:84px;border-radius:0;padding:8px max(6px,calc((100% - 560px)/2)) max(24px,env(safe-area-inset-bottom));background:color-mix(in srgb,var(--v-c) 88%,transparent)!important;-webkit-backdrop-filter:blur(18px) saturate(1.4);backdrop-filter:blur(18px) saturate(1.4);box-shadow:none;border-top:1px solid var(--v-trait);transform:none!important;opacity:1!important;align-items:flex-start}
#E .ong.o1 button{height:52px;border-radius:12px;background:none!important;color:var(--gris);font-size:10.5px;letter-spacing:0;gap:4px;transition:color .2s}
#E .ong.o1 button.on{color:var(--v-fonce)}
#E .ong.o1 svg{width:24px;height:24px;stroke-width:1.5}
#E .ong.o1 button.on svg{stroke-width:1.9}
/* 30/11 (D174, Marie : « B · Capsule ») : la barre du bas = une capsule arrondie qui flotte, l'onglet choisi dans une pastille rose ;
   fond PLEIN (le texte se voyait à travers une capsule transparente). Maquette : site/idees/icones-bas-3011.html */
#E .ong.o1{left:max(12px,calc((100% - 560px)/2))!important;right:max(12px,calc((100% - 560px)/2))!important;bottom:max(16px,env(safe-area-inset-bottom))!important;min-height:0;padding:5px;border-radius:34px;border:1px solid rgba(255,255,255,.75);border-top:1px solid rgba(255,255,255,.75);background:#FBF8F5!important;box-shadow:0 18px 36px -18px rgba(60,30,35,.45),inset 0 1px 0 rgba(255,255,255,.8);align-items:center}
#E .ong.o1 button{height:56px;border-radius:28px;font-size:10px;font-weight:500;gap:3px;transition:background .25s,color .2s,transform .12s}
#E .ong.o1 button.on{background:color-mix(in srgb,var(--v-acc,#B5475E) 16%,#fff)!important;font-weight:600}
#E .ong.o1 button:active{transform:scale(.94)}
#E .ong.o1 svg.ic-t,#E .ong.o1 svg.ic-p{width:24px;height:24px;stroke:none;fill:none}
#E .ong.o1 svg.ic-p,#E .ong.o1 button.on svg.ic-t{display:none}
#E .ong.o1 button.on svg.ic-p{display:block}
#E .toast{background:var(--v-acc,#B5475E);border-radius:14px}
#E .feuille{background:var(--v-c)}
#E .feuille:has(.fi-sw){height:100%}   /* 18/11 (Marie) : la fiche d'une cliente s'ouvre tout de suite en grand (avant : petite, puis elle grandissait quand l'historique arrivait) */
#E .feuille h3{font:650 28px/1.1 LoginailTitre,Jost,sans-serif;letter-spacing:-.01em}   /* 29/11 (D149, Marie : « Nouvelle cliente, l'écriture me plaît pas ») : titres des fiches en Literata italique, comme les titres des onglets */
/* 29/11 (Marie : « je veux que Ajouter soit visible, la note plus petite ») : la note fait 1 ligne et grandit quand on écrit ; le bouton Ajouter / Enregistrer reste toujours visible en bas */
#E .fc #c-no{height:50px;min-height:50px;max-height:150px;overflow-y:auto}
#E .fc [data-a="cli-ok"]{position:sticky;bottom:-56px;z-index:3;margin-top:24px;box-shadow:0 0 0 10px var(--v-c),0 -10px 12px 4px var(--v-c)}
#E .chip.on,#E .su-puces button.on,#E .fi-puces button.on{background:var(--v-acc,#B5475E)!important;color:#fff!important}
/* 29/11 (Marie) : « Fermer mon salon » écrit comme le mois de l'Agenda (D148) ; « Vacances » choisi et « Fermer ce jour » dans la couleur de l'appli, plus en noir */
#E .feuille h3.cg-t{font:500 19px/1.25 Jost,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--v-acc,#B5475E);margin:4px 34px 6px;text-wrap:balance}
#E .su-puces.cg-p button.on{background:var(--v-acc,#B5475E)!important}
#E .btn.cg-b{background:var(--v-acc,#B5475E)}
/* les pastilles « en ligne » : texte un peu plus foncé pour bien se lire */
#E .en-ligne,#E .v-pastille{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:99px;background:var(--v-rose)!important;color:color-mix(in srgb,var(--v-acc) 74%,#000)!important;font-size:11px;font-style:normal;font-weight:400;vertical-align:1px}
#E .noire{border-radius:24px}

/* ----- Accueil ----- */
#E .v-prochain.v-demain .v-rond{display:none}
#E .v-prochain{background:#fff;border-radius:24px;padding:20px;margin-top:20px;box-shadow:0 18px 40px -26px rgba(120,40,55,.45);cursor:pointer;position:relative}
/* 25/11 (Marie, idée A) : le grand rond du temps qui reste avant la prochaine cliente ; plein à 1 h ou plus, il se vide ; sous 10 min, rouge et il bat */
#E .v-rond{position:absolute;top:18px;right:18px;width:88px;height:88px;pointer-events:none}
#E .v-rond svg{width:100%;height:100%;overflow:visible}
#E .v-rond .tr line{stroke:color-mix(in srgb,var(--v-acc) 16%,#fff);stroke-width:2;stroke-linecap:round}#E .v-rond .tr line.g{stroke:color-mix(in srgb,var(--v-acc) 28%,#fff);stroke-width:2.6}
#E .v-rond .p{fill:none;stroke:color-mix(in srgb,var(--v-acc) 62%,#fff);stroke-width:4.5;stroke-linecap:round;transition:stroke .6s}
#E .v-rond .bl{fill:#fff;stroke:color-mix(in srgb,var(--v-acc) 62%,#fff);stroke-width:2.4;transition:stroke .6s}
#E .v-rond .t{position:absolute;inset:0;display:grid;place-content:center;text-align:center;line-height:1}
#E .v-rond .t b{font:500 29px/1 LoginailTitre,Jost,sans-serif;font-variant-numeric:lining-nums}#E .v-rond .t b.h{font-size:23px}#E .v-rond .t small{display:block;font-size:11px;color:var(--gris);margin-top:2px}#E .v-rond .t small:empty{display:none}
#E .v-rond.vite .p,#E .v-rond.vite .bl{stroke:#E58A8A}#E .v-rond.vite{animation:vRond 2.4s ease-in-out infinite}
@keyframes vRond{50%{transform:scale(1.03)}}
@media (prefers-reduced-motion:reduce){#E .v-rond.vite{animation:none}}
#E .v-prochain .v-cli{padding-right:4px}
#E .v-lab{font-size:12.5px;color:var(--gris)}
#E .v-grand{display:flex;align-items:baseline;gap:10px;margin:2px 0 12px}
#E .v-grand b{font:500 52px/1 LoginailTitre,Jost,sans-serif;font-variant-numeric:lining-nums}
#E .v-grand span{font-size:13px;color:var(--v-acc)}
#E .v-cli{display:flex;align-items:center;gap:12px;font-size:15px}
#E .v-cli small,#E .v-maint small{display:block;font-size:13px;color:var(--gris)}
#E .v-av{width:42px;height:42px;border-radius:50%;background:var(--v-rose);color:var(--v-acc);display:grid;place-items:center;font:500 18px LoginailTitre,Jost,sans-serif;flex:none}
#E .v-av.petit{width:34px;height:34px;font-size:15px}
#E .v-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:16px}
#E .v-annonce{background:var(--v-rose);border-radius:16px;padding:12px 14px;margin:0 0 22px;font-size:14px}
#E .v-annonce>i{width:7px;height:7px;background:var(--v-acc)}
#E .v-annonce .fl{margin-left:auto;color:var(--v-acc);font-size:13px;white-space:nowrap}
#E .v-chiffres{display:grid;grid-template-columns:repeat(3,1fr);margin:0 0 6px}
#E .v-chiffres.v-c2{grid-template-columns:repeat(2,1fr)}
#E .v-chemin{background:#fff;border:1px solid var(--v-trait);border-radius:18px;padding:12px 14px 11px;margin:4px 0 6px}
#E .v-ch-k{font-size:12px;color:var(--gris);margin-bottom:6px}
#E .v-ch-l{display:flex;align-items:flex-start;gap:6px}#E .v-ch-l>div{flex:1;min-width:0}
#E .v-ch-l b{display:block;font:500 22px/1.1 LoginailTitre,Jost,sans-serif;font-variant-numeric:lining-nums;color:var(--v-encre)}#E .v-ch-l span{display:block;font-size:11.5px;color:var(--gris);line-height:1.3}
#E .v-ch-l i{font-style:normal;color:var(--v-acc);opacity:.6;padding-top:3px}
#E .v-ch-s{font-size:11.5px;color:var(--gris);margin-top:7px;border-top:1px solid var(--v-trait);padding-top:7px}#E .v-chiffres.v-c1{grid-template-columns:1fr}
#E .v-chiffres div{padding:0 4px;min-width:0}
#E .v-chiffres div+div{border-left:1px solid var(--v-trait);padding-left:16px}
#E .v-chiffres b{display:block;font:500 28px/1.1 LoginailTitre,Jost,sans-serif;font-variant-numeric:lining-nums;white-space:nowrap}
#E .vue[data-p="acc"] .v-chiffres b{font:500 clamp(15px,4.9vw,19px)/30px Jost,sans-serif;letter-spacing:.16em;color:var(--v-acc)}@media(max-width:359px){#E .vue[data-p="acc"] .v-chiffres b{letter-spacing:.05em}}   /* 30/11 (D168, Marie : « c'est la numéro 1 ») : les 3 chiffres de l'Accueil comme le mois NOVEMBRE de l'Agenda */
#E .v-chiffres span{font-size:12.5px;color:var(--gris)}
#E .v-maint{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:18px;background:#fff;border:1px solid var(--v-trait);font-size:15px;cursor:pointer}
#E .v-pulse{width:8px;height:8px;border-radius:50%;background:#3D8B66;box-shadow:0 0 0 4px rgba(61,139,102,.15);flex:none;animation:vPulse 2s ease-in-out infinite}
@keyframes vPulse{50%{box-shadow:0 0 0 7px rgba(61,139,102,.06)}}
#E .v-jq{margin-left:auto;font-size:12.5px;color:var(--gris);text-align:right}
#E .v-creneaux{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -22px;padding:0 22px 2px;scroll-snap-type:x proximity;scroll-padding-inline:22px}#E .v-creneaux::after{content:"";flex:none;width:14px}
#E .v-creneaux::-webkit-scrollbar{display:none}
#E .v-cr{flex:none;border-radius:16px;padding:12px 14px;border:1px dashed color-mix(in srgb,var(--v-acc) 45%,transparent);background:color-mix(in srgb,var(--v-rose) 40%,transparent);font:inherit;text-align:left;color:inherit;cursor:pointer;scroll-snap-align:start;transition:transform .12s}
#E .v-cr b{display:block;font-weight:500;font-size:14.5px;font-variant-numeric:lining-nums}
#E .v-cr span{font-size:12.5px;color:var(--v-acc)}
#E .v-l{display:flex;align-items:center;gap:12px;padding:13px 0;font-size:15px;cursor:pointer}
#E .v-l+.v-l{border-top:1px solid var(--v-trait)}
#E .v-l .v-h{width:44px;flex:none;font-variant-numeric:tabular-nums;font-size:14px;color:var(--gris)}
#E .v-l .v-t{min-width:0}
#E .v-l small{display:block;font-size:12.5px;color:var(--gris);margin-top:1px}
#E .v-l .v-p{margin-left:auto;font-size:13.5px;white-space:nowrap}
#E .v-l.passe{opacity:.4}
#E .v-l.bloc .v-t{color:var(--gris)}
#E .v-l .sw{margin-left:auto}
#E .v-x{flex:none;border:0;background:none;color:var(--gris);font-size:18px;padding:4px 0 4px 6px;cursor:pointer;opacity:.7}
#E .acc-plus{color:var(--gris);text-decoration:none;padding:10px 0 12px;border-top:1px solid var(--v-trait)}
#E .acc-caisse{background:#fff;border:1px solid var(--v-trait);border-radius:20px;margin-top:26px}
#E .acc-caisse .pil.noir{background:var(--v-acc,#B5475E)!important;border-radius:12px!important}
#E .vide2{display:flex;align-items:center;gap:12px}
/* ----- Agenda ----- */
#E .nav-sem{margin:18px 0 12px;font-size:13px;color:var(--gris)}
#E .nav-sem button{width:34px;height:34px;background:rgba(255,255,255,.7);color:var(--v-fonce);font-size:16px}
#E .su-auj2{color:var(--v-fonce);box-shadow:0 6px 16px -10px rgba(120,40,55,.5)}
#E .semaine{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:0}
#E .semaine button{width:auto;height:auto;padding:8px 0 10px;border-radius:16px;gap:2px;background:none;color:inherit;transition:background .2s}
#E .semaine button small{font-size:11.5px;color:var(--gris)}
#E .semaine button b{font:500 22px/1.1 LoginailTitre,Jost,sans-serif;font-variant-numeric:lining-nums;color:var(--v-encre)}
#E .semaine button i{width:4px;height:4px;margin-top:3px;background:transparent}
#E .semaine button.plein i{background:var(--v-acc);opacity:.6}
#E .semaine button.on{background:var(--v-acc,#B5475E)}   /* 29/11 (Marie) : le jour choisi dans la couleur de l'appli, plus en noir */
#E .semaine button.on small{color:rgba(255,255,255,.7)}#E .semaine button.on b{color:#fff}#E .semaine button.on i{background:#fff;opacity:1}
#E .semaine button.fj{opacity:1}#E .semaine button.fj b{color:#C9BFB6;text-decoration:none}
#E .vue.on[data-p="ag"]{display:flex;flex-direction:column;overflow:hidden;padding-bottom:calc(env(safe-area-inset-bottom) + 96px)}
#E .vue[data-p="ag"]>*{flex:none}
#E .vue[data-p="ag"]>.pap{flex:1 1 auto;min-height:120px;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:none}
#E .vue[data-p="ag"]>.pap::-webkit-scrollbar{display:none}
/* 18/11 (Marie, version 1 « douce ») : Clientes et Mon site écrits un peu plus petit, titres à la taille de l'agenda.
   La case « Chercher » garde 16 px dans la saisie (en dessous, l'iPhone zoome tout l'écran quand on tape). */
#E .vue:is([data-p="cl"],[data-p="si"]) .tete h1{font-size:30px}
#E .vue:is([data-p="cl"],[data-p="si"]) .tete small,#E .vue[data-p="si"] .v-enligne{font-size:12px}
#E .vue:is([data-p="cl"],[data-p="si"]) .v-haut{padding-bottom:12px}
#E .vue[data-p="cl"] label.cherche{height:42px;font-size:14px}
#E .vue[data-p="cl"] .v-rondb,#E .vue[data-p="cl"] [data-a="tri-menu"]{width:40px!important;height:40px!important}
#E .vue[data-p="cl"] .v-filtres button{height:30px;font-size:12.5px;padding:0 13px}
#E .vue[data-p="cl"] .v-lettre{font-size:17px;height:auto;margin-bottom:4px}
#E .vue[data-p="cl"] .cli{padding-top:9px;padding-bottom:9px;min-height:0}
#E .vue[data-p="cl"] .cli .av{width:34px;height:34px;font-size:13px}
#E .vue[data-p="cl"] .cli .t b{font-size:14.5px}#E .vue[data-p="cl"] .cli .t span{font-size:12px}
#E .vue[data-p="cl"] .cli .fl{font-size:15px}
#E .vue[data-p="si"] .v-img{height:150px}#E .vue[data-p="si"] .v-nomsite{font-size:24px}
#E .vue[data-p="si"] .v-bas{padding-top:10px;padding-bottom:10px}#E .vue[data-p="si"] .v-voir{font-size:14px}
#E .vue[data-p="si"] .btn{height:44px;font-size:14.5px}
#E .vue[data-p="si"] .v-chiffres b,#E .vue[data-p="si"] .v-chiffres strong{font-size:24px}#E .vue[data-p="si"] .v-chiffres{font-size:12.5px}
#E .vue[data-p="si"] .ligne{padding-top:11px;padding-bottom:11px;min-height:0}
#E .vue[data-p="si"] .ligne .t{font-size:14.5px;height:auto;min-width:0}#E .vue[data-p="si"] .ligne .t span,#E .vue[data-p="si"] .ligne .t small{font-size:12px}
#E .vue[data-p="si"] .v-ico{width:32px;height:32px}
#E .vue[data-p="ag"] .pap{padding-bottom:50px}
#E .vue[data-p="ag"] .pap .pl{height:var(--plh,30px)}
#E .vue[data-p="ag"] .pap .pl span{font-size:11px}
#E .vue[data-p="ag"] .pap .pr{padding:4px 9px 4px 12px}
#E .vue[data-p="ag"] .pap .pr b{font-size:13px}#E .vue[data-p="ag"] .pap .pr span{font-size:11.5px}
#E .vue[data-p="ag"] .pap .pr.v-une{display:flex;flex-direction:row;align-items:center;gap:6px;white-space:nowrap;overflow:hidden;padding-top:1px;padding-bottom:1px}
#E .vue[data-p="ag"] .pap .pr.v-une b{flex:none}#E .vue[data-p="ag"] .pap .pr.v-une>span{overflow:hidden;text-overflow:ellipsis;min-width:0}
#E .vue[data-p="ag"] .pap .pr.v-mini{padding-top:0;padding-bottom:0;border-radius:7px;line-height:1;box-sizing:border-box}
#E .vue[data-p="ag"] .pap .pr.v-mini b{font-size:12px;line-height:1}#E .vue[data-p="ag"] .pap .pr.v-mini>span{font-size:11px;line-height:1}
#E .fc .chips.ch-dur{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important}
#E .fc .chips.ch-dur .chip{align-items:center;text-align:center;padding:9px 2px;white-space:nowrap}
#E .vue[data-p="ag"] .tete h1{font-size:30px}
#E .vue[data-p="ag"] .tete small{font-size:12px}
/* 30/11 (Marie : « réglages, mon site, clientes, agenda et la date d'aujourd'hui pas à la même taille […] toujours à la même taille, c'est plus élégant ») :
   UNE seule taille pour les 5 titres, celle où la date la plus longue (« Dimanche 30 novembre ») tient à côté de la cloche ; au plus 30 px. Même chose pour la petite ligne au-dessus (12 px). */
#E .tete{container-type:inline-size}
#E .vue[data-p] .tete h1,#E .vue[data-p] .v-haut-acc .tete h1,#E .vue[data-p] .av-tete h1{font-size:min(30px,calc((100cqw - 46px) / 11.8))!important}
#E .vue[data-p] .tete small,#E .vue[data-p="si"] .tete .v-enligne{font-size:12px!important}
/* 30/11 (Marie : « lundi 30 novembre est plus bas que Agenda, Clientes ; Mon site un peu plus bas… ») : le titre au MÊME endroit sur les 5 écrans.
   Avant, il se calait en bas des ronds de droite (cloche + ? empilés sur l'Accueil) : il descendait selon l'écran. Maintenant il se cale en haut ;
   la petite ligne fait toujours 14 px de haut ; l'Accueil (pas de petite ligne, D165) garde sa place vide pour que la date tombe pile au même endroit. */
#E .vue[data-p] .tete>div:first-child{align-self:flex-start}
#E .vue[data-p] .tete small{height:14px;line-height:14px;overflow:visible;white-space:nowrap}
#E .vue[data-p] .v-haut-acc .tete>div:first-child{padding-top:14px}
#E .vue[data-p] .v-haut-acc .tete{position:relative}#E .vue[data-p] .v-haut-acc .v-btns{position:absolute;top:6px;right:0}   /* la cloche et le ? ne poussent plus rien : la ligne sous la date reste collée à la date */
#E .vue[data-p] .v-haut-acc .tete>div:first-child{padding-right:100px}
#E .vue[data-p] .v-haut-acc .tete h1{font-size:min(30px,calc((100cqw - 46px) / 11.8),calc((100cqw - 100px) / (var(--n, 21) * .58)))!important}   /* 01/12 : même taille que les autres titres ; seulement une date longue sur petit téléphone rétrécit pour ne pas toucher la cloche */
#E .vue[data-p] .pj-l1{font-size:clamp(12px,calc((100vw - 96px) / 19.4),16.5px)}   /* la ligne sous la date s'arrête avant le rond « ? » */
#E .vue[data-p] .v-haut-acc .tete{min-height:50px}#E .vue[data-p="acc"]:has(.pj-l1) .v-haut-acc .tete{min-height:0}   /* Accueil normal : les cartes restent sous la cloche et le ? ; 1er jour : la ligne colle à la date */
#E .vue[data-p="ag"] .v-haut{padding-bottom:10px}
#E .vue[data-p="ag"] .nav-sem{margin:8px 0 4px;font-size:12px}
#E .vue[data-p="ag"] .nav-sem button{width:30px;height:30px;font-size:14px}
#E .vue[data-p="ag"] .semaine button{padding:5px 0 7px;border-radius:14px}
#E .vue[data-p="ag"] .semaine button b{font-size:19px}
#E .vue[data-p="ag"] .semaine button small{font-size:10.5px}
#E .vue[data-p="ag"] .v-haut+.k,#E .vue[data-p="ag"] .k{margin:8px 0 8px;font-size:12.5px}
#E .pap{background:#fff;border-radius:22px;border:1px solid var(--v-trait);box-shadow:none;margin-top:0;padding-left:52px}
#E .pap:before{display:none}
#E .pap .pl{border-bottom-color:transparent}
#E .pap .pl:not(.plein){border-bottom-color:var(--v-trait)}
#E .pap .pl span{top:-7px;left:-46px;width:36px;font-size:11.5px;color:var(--gris)!important;font-variant-numeric:tabular-nums;background:#fff}
#E .pap .pl span.maint{color:var(--v-acc)!important;font-weight:500}
#E .pap .pr{left:56px;right:12px;border-radius:12px;background:var(--v-rose);box-shadow:inset 3px 0 0 var(--v-acc)!important;padding:6px 10px 6px 13px;z-index:2}
#E .pap .pr b{font-size:13.5px;font-weight:500;line-height:1.25}
#E .pap .pr span{font-size:11.5px;color:var(--gris)}
#E .pap .pr span strong{font-weight:400;font-size:11.5px;margin:0;color:var(--gris);font-variant-numeric:tabular-nums}
#E .pap .pr.ligne-en{background:#fff;border:1px solid color-mix(in srgb,var(--v-acc) 40%,transparent)}
#E .pap .pr.v-fini{opacity:.45}
#E .pap .pr.v-bloc{background:repeating-linear-gradient(135deg,#F3EFEB 0 7px,#EEE9E4 7px 14px);box-shadow:inset 3px 0 0 #C9BFB6!important}
#E .pap .pr.v-bloc b{font-weight:400;color:var(--gris)}
#E .pap .pr.su-tient{background:#fff}
/* 22/11 (Marie : « dans un rectangle arrondi, ça fait moche ») : en Jour, les heures vont d'un bord à l'autre et jusqu'à la barre du bas.
   L'ombre de 16 px remplit l'écart entre deux journées quand elle glisse (ECART de jour-glisse.js) : une seule longue bande. */
#E .vue[data-p="ag"]>.pap{margin:0 -22px calc(max(24px,env(safe-area-inset-bottom)) - env(safe-area-inset-bottom) - 35px);border:0;border-radius:0;padding-bottom:74px;box-shadow:0 -1px 0 #E9E5E2,16px 0 0 #fff,16px -1px 0 #E9E5E2}
/* le pouce posé sur un rendez-vous fait défiler les heures ; rester appuyée le déplace toujours (suite.js bloque alors le défilement) */
#E .vue[data-p="ag"]>.pap .pr{touch-action:pan-y}
@media (min-width:700px){html.plein #E .vue[data-p="ag"]>.pap{margin-left:0;margin-right:0;box-shadow:0 -1px 0 #E9E5E2}}
@media (min-width:1000px) and (orientation:landscape){html.plein #E .vue[data-p="ag"]>.pap{margin-left:-34px;margin-right:-34px;box-shadow:0 -1px 0 #E9E5E2,16px 0 0 #fff}}
#E .v-now{position:absolute;left:46px;right:0;height:0;border-top:1.5px solid var(--v-acc);z-index:1;pointer-events:none}
#E .v-now:before{content:"";position:absolute;left:-4px;top:-4.5px;width:7px;height:7px;border-radius:50%;background:var(--v-acc)}
#E .v-fab{position:absolute;z-index:69;right:max(20px,calc((100% - 560px)/2 + 20px));bottom:calc(max(24px,env(safe-area-inset-bottom)) + 78px);width:42px;height:42px;border-radius:50%;border:0;background:var(--v-acc,#B5475E);color:#fff;display:grid;place-items:center;padding:0;cursor:pointer;box-shadow:0 14px 30px -12px color-mix(in srgb,var(--v-acc,#B5475E) 75%,#000);transition:transform .12s;animation:vFab .3s cubic-bezier(.3,1.4,.5,1)}
#E .v-fab[hidden]{display:none}
/* 22/11 (Marie) : le « + » à la taille des ronds du haut ; le doigt garde une zone plus large */
#E .v-fab:before{content:"";position:absolute;inset:-5px;border-radius:50%}
@media (max-width:350px){#E .v-fab{width:36px;height:36px}#E .v-fab:before{inset:-6px}}
#E .nav-sem span{white-space:nowrap}
#E .nav-sem .v-ferme{font-style:normal;font-weight:500;color:var(--v-acc)}
@media (max-width:350px){#E .vue[data-p="ag"] .nav-sem[data-ferme] span{font-size:11px}}
@keyframes vFab{from{transform:scale(.6);opacity:0}}
/* ----- Clientes ----- */
#E .v-cherche{display:flex;gap:8px;align-items:center;margin-top:18px;position:relative}
#E .cherche{height:46px;border-radius:14px;background:#fff;border:1px solid var(--v-trait);padding:0 14px;font-size:15px}
#E .v-cherche .v-rondb{width:46px;height:46px}
#E .v-filtres{display:flex;gap:8px;margin:14px -22px 0;padding:0 22px;overflow-x:auto;scrollbar-width:none}
#E .v-filtres::-webkit-scrollbar{display:none}
#E .v-ig{font-weight:400;font-size:.86em;color:var(--v-gris,#8A847E)}
#E .v-total{margin:22px 26px 8px 6px;text-align:center;font-size:13px;line-height:1.45;color:var(--v-doux,#8A847E)}
/* 17/11 (Marie) : le calendrier du mois et le menu de tri passaient SOUS la bande des jours, les rendez-vous et les filtres (ils étaient enfermés au niveau 1) ; le mois n'est plus transparent */
#E .v-haut>.tete,#E .v-haut>.v-cherche{z-index:40!important}#E .calm{background:#fff!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;box-shadow:0 24px 60px -18px rgba(30,28,27,.45)!important}
#E .v-filtres button{flex:none;height:34px;padding:0 14px;border-radius:99px;background:rgba(255,255,255,.75);border:1px solid var(--v-trait);font:inherit;font-size:13px;color:inherit;cursor:pointer;transition:background .2s,color .2s}
#E .v-filtres button.on{background:var(--v-acc,#B5475E);color:#fff;border-color:var(--v-fonce)}
#E .vue[data-p="cl"] .v-groupe{margin-right:14px}
#E .v-lettre{font:500 20px LoginailTitre,Jost,sans-serif;color:var(--v-acc);margin:14px 0 6px 2px}
#E .v-groupe:first-of-type .v-lettre{margin-top:4px}
#E .v-liste{padding:2px 16px}
#E .cli{border-bottom-color:var(--v-trait);font-size:15px}
#E .cli .av{background:var(--v-rose);color:var(--v-acc);font:500 16px LoginailTitre,Jost,sans-serif}
#E .cli b{font-size:15px}
#E .cli span{font-size:12.5px;color:var(--gris)}
#E .cli .fl{margin-left:auto;color:#C4BAB1;font-size:18px;font-style:normal}
#E .su-rel{background:var(--v-rose);border-radius:16px;margin-top:16px}
#E .su-rel span{color:#6d5a58}
#E .tris{border-radius:18px!important}
#E .idx2{display:none!important}
#E .v-idx{position:absolute;right:4px;top:50%;transform:translateY(-50%);z-index:12;display:flex;flex-direction:column;align-items:center;padding:8px 3px;pointer-events:none;-webkit-user-select:none;user-select:none}
#E .v-idx[hidden]{display:none}
#E .v-idx span{font-size:10px;font-weight:500;line-height:var(--lh,15px);width:16px;text-align:center;color:var(--v-acc);border-radius:50%;transition:transform .1s}
#E .v-idx span.on{transform:scale(1.5)}#E .v-idx span.x{opacity:.35}
/* ----- Mon site ----- */
#E .v-enligne{display:inline-flex;align-items:center;gap:6px;color:#2E6B4F}
#E .v-enligne:before{content:"";width:7px;height:7px;border-radius:50%;background:#3D8B66}
#E .v-apercu{border-radius:24px;overflow:hidden;background:#fff;box-shadow:0 18px 40px -26px rgba(120,40,55,.45);margin-top:18px}
#E .v-img{height:190px;background:var(--v-rose) center/cover;position:relative;cursor:pointer}
#E .v-img:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 38%,rgba(0,0,0,.5))}
#E .v-img.sans:after{display:none}
#E .v-nomsite{position:absolute;left:16px;right:16px;bottom:12px;z-index:2;color:#fff;font:600 30px/1.05 LoginailTitre,Jost,sans-serif;text-shadow:0 1px 12px rgba(0,0,0,.25);overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
#E .v-img.sans .v-nomsite{color:var(--v-fonce);text-shadow:none}
#E .v-bas{display:flex;align-items:center;gap:10px;padding:14px 16px;font-size:15px}
#E .v-voir{cursor:pointer;flex:1;min-width:0}
#E .v-bas small{display:block;font-size:12.5px;color:var(--gris)}
#E .v-bas .v-btn{height:38px;font-size:13px;flex:none}
#E .btn.v-large{width:100%;height:50px;margin:14px 0 0}
#E .vue[data-p="si"] .v-chiffres{margin-top:0}
/* ----- Réglages ----- */
#E .v-teinte{flex-wrap:wrap;padding-bottom:12px}
#E .v-ronds-t{display:flex;justify-content:space-between;width:100%;padding:4px 2px 2px}
#E .v-ronds-t button{width:32px;height:32px;flex:none;border-radius:50%;border:0;padding:0;cursor:pointer;box-shadow:0 0 0 1px rgba(0,0,0,.06);transition:box-shadow .2s,transform .12s}
#E .v-ronds-t button.on{box-shadow:0 0 0 2px #fff,0 0 0 3.5px var(--v-fonce)}
#E .v-danger .t{color:#A04A4A}
#E .fi-pas b{font:500 22px LoginailTitre,Jost,sans-serif;font-variant-numeric:lining-nums tabular-nums;min-width:24px;text-align:center}
#E .fi-pas button{background:var(--v-rose)!important;color:var(--v-fonce)!important;border:0!important}
#E .fi-puces button{border-radius:99px;border:1px solid var(--v-trait);background:#fff;height:34px;padding:0 14px;font-size:13px}
#E .fi-in{border:1px solid var(--v-trait);border-radius:14px;background:#fff;padding:10px 14px}
#E .vue[data-p="re"] .ligne:is([data-s5="plusieurs"],[data-a="export"],[data-a="suppr"],[data-a="lien"],[data-a="lien2"],[data-a="deco"]) .s5-ic{display:none}
#E .v-fid{padding:2px 0 14px}
#E .v-fid-carte{border-radius:18px;padding:14px 16px;background:linear-gradient(135deg,var(--v-acc,#B5475E),color-mix(in srgb,var(--v-acc,#B5475E) 70%,var(--v-acc)));color:#fff}
#E .v-fid-t{display:flex;justify-content:space-between;gap:10px;font:500 17px LoginailTitre,Jost,sans-serif}
#E .v-fid-p{display:grid;gap:6px;margin:12px 0 10px}#E .v-fid-p.serre{gap:3px}
#E .v-fid-p i{aspect-ratio:1;border-radius:50%;border:1px solid rgba(255,255,255,.45);transition:background .2s}
#E .v-fid-p i.ok{background:var(--v-rose);border-color:var(--v-rose)}
#E .v-fid-b{font-size:12px;opacity:.85;font-variant-numeric:lining-nums}
#E .v-fid-leg{font-size:12px;color:var(--gris);margin:8px 2px 0}
@media (prefers-reduced-motion:reduce){#E .v-pulse,#E .v-fab{animation:none}}
`;
  document.head.appendChild(st);
})();

/* 25/11 (Marie, idée A, « un rond qui fait le temps », plus doux) : le cadran part de la fin de la cliente d'avant (sinon 2 h avant) et se vide jusqu'à la prochaine */
(function () {
  const pt = (r, f) => [50 + r * Math.sin(f * 2 * Math.PI), 50 - r * Math.cos(f * 2 * Math.PI)];
  const met = () => document.querySelectorAll("#E .v-rond[data-debut]").forEach(r => {
    const deb = +new Date(r.dataset.debut), dep = +new Date(r.dataset.depuis || deb - 7200000), now = Date.now(), mn = Math.max(0, Math.round((deb - now) / 60000));
    let f = Math.max(0, Math.min(1, (deb - now) / Math.max(60000, deb - dep))); if (f > .9999) f = .9999;
    const b = r.querySelector(".t b"), u = r.querySelector(".t small"), p = r.querySelector(".p"), bl = r.querySelector(".bl"), R = 43.2, [x, y] = pt(R, f);
    const t = mn >= 60 ? Math.floor(mn / 60) + "h" + (mn % 60 ? String(mn % 60).padStart(2, "0") : "") : String(mn);
    if (b.textContent !== t) b.textContent = t; b.classList.toggle("h", mn >= 60); u.textContent = mn >= 60 ? "" : "min";
    p.setAttribute("d", f > 0 ? `M50 ${50 - R} A${R} ${R} 0 ${f > .5 ? 1 : 0} 1 ${x.toFixed(2)} ${y.toFixed(2)}` : "");
    bl.setAttribute("cx", x.toFixed(2)); bl.setAttribute("cy", y.toFixed(2)); bl.style.display = f > 0 ? "" : "none";
    r.classList.toggle("vite", mn <= 10); r.setAttribute("aria-label", "dans " + (mn >= 60 ? t.replace("h", " h ") : mn + " min")); });
  new MutationObserver(() => { if (document.querySelector("#E .v-rond[data-debut] .t b:empty")) met(); }).observe(document.documentElement, { childList: true, subtree: true });
  setInterval(met, 20000); document.addEventListener("visibilitychange", () => { if (!document.hidden) met(); });
})();

/* 25/11 (Marie : « en bas on ne le voit pas ») : l'anniversaire du jour tout en haut de l'Accueil, au-dessus de « Prochaine cliente ».
   Une petite croix : « c'est bon, je l'ai vu » → la carte disparaît pour aujourd'hui (gardé dans le téléphone). Toucher la carte → réglages des SMS d'anniversaire. */
const ANV_CLE = "loginail-anniv-vu", anvJour = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
function annivHaut(now, salon) {
  try { if (localStorage.getItem(ANV_CLE) === anvJour(now)) return ""; } catch (x) {}
  const md = anvJour(now).slice(5), anv = S.clientes.filter(c => c.anniversaire && String(c.anniversaire).slice(5, 10) === md); if (!anv.length) return "";
  const off = window.__annivCoupe && window.__annivCoupe(), sms = anv.filter(c => !off && c.ok_sms_anniv), noms = l => l.map(c => c.prenom || nomCli(c)).join(", ").replace(/, ([^,]*)$/, " et $1");
  const sous = off ? "SMS d’anniversaire coupés" : sms.length === anv.length ? (anv.length > 1 ? "Leur SMS part tout seul à 11 h" : "Son SMS part tout seul à 11 h") : sms.length ? `SMS à 11 h pour ${noms(sms)}` : (anv.length > 1 ? "Envoie-leur un petit mot" : "Envoie-lui un petit mot, elle va adorer");
  const ecrire = anv.filter(c => (off || !c.ok_sms_anniv) && (c.telephone || "").trim()).map(c => { const tel = c.telephone.replace(/\s/g, ""), txt = encodeURIComponent(`Joyeux anniversaire ${c.prenom || ""} ! Très belle journée de la part de ${salon}.`);
    return `<a class="anh-e" href="sms:${esc(tel)}&body=${txt}">Écrire${anv.length > 1 ? " à " + esc(c.prenom || nomCli(c)) : ""}</a>`; }).join("");
  return `<div class="anh" data-a="ms-anniv" role="button"><span class="anh-g" aria-hidden="true">🎂</span><div class="anh-t"><b>Aujourd’hui, c’est l’anniversaire de ${esc(noms(anv))}</b><small>${esc(sous)}</small>${ecrire ? `<div class="anh-es">${ecrire}</div>` : ""}</div><button type="button" class="anh-x" data-anh-x aria-label="C’est vu, enlever">×</button></div>`;
}
{ const st = document.createElement("style"); st.textContent = `
#E .anh{position:relative;display:flex;align-items:flex-start;gap:12px;margin-top:18px;padding:13px 40px 13px 13px;border-radius:20px;background:linear-gradient(135deg,#fff,color-mix(in srgb,var(--v-rose) 55%,#fff));box-shadow:0 14px 32px -26px rgba(120,40,55,.5);cursor:pointer;animation:anhIn .35s cubic-bezier(.2,.9,.3,1) both;transition:opacity .25s,transform .25s}
#E .anh-g{flex:none;width:42px;height:42px;border-radius:50%;background:#fff;display:grid;place-items:center;font-size:21px;box-shadow:0 4px 10px -6px rgba(120,40,55,.4)}
#E .anh-t{flex:1;min-width:0;padding-top:2px}#E .anh-t b{display:block;font-weight:500;font-size:15px;line-height:1.25;overflow-wrap:anywhere}#E .anh-t small{display:block;font-size:12.5px;color:var(--v-doux,#776D64);margin-top:3px}
#E .anh-es{display:flex;flex-wrap:wrap;gap:6px;margin-top:9px}
#E .anh-e{height:32px;padding:0 14px;border-radius:999px;background:var(--v-acc,#B5475E);color:#fff;font-size:13px;display:inline-flex;align-items:center;text-decoration:none}
#E .anh-x{position:absolute;top:6px;right:6px;width:32px;height:32px;border:0;border-radius:50%;background:none;color:#9A9089;font-size:20px;line-height:1;padding:0;cursor:pointer;display:grid;place-items:center}
#E .anh-x:active{background:rgba(30,28,27,.06)}
#E .anh.part{opacity:0;transform:translateY(-6px) scale(.98)}
#E .anh+.v-prochain{margin-top:12px}
@keyframes anhIn{from{opacity:0;transform:translateY(6px)}}
@media (prefers-reduced-motion:reduce){#E .anh{animation:none;transition:none}}`; document.head.appendChild(st); }
document.addEventListener("click", e => { const x = e.target.closest && e.target.closest("[data-anh-x]"); if (!x) return; e.stopPropagation(); e.preventDefault();
  try { localStorage.setItem(ANV_CLE, anvJour(new Date())); } catch (z) {}
  const c = x.closest(".anh"); if (!c) return; c.style.height = c.offsetHeight + "px"; c.classList.add("part");
  setTimeout(() => { c.style.transition = "height .25s,margin .25s,padding .25s"; c.style.height = "0px"; c.style.marginTop = "0px"; c.style.paddingTop = c.style.paddingBottom = "0px"; c.style.overflow = "hidden"; }, 200);
  setTimeout(() => c.remove(), 480); }, true);
document.addEventListener("click", e => { const a = e.target.closest && e.target.closest(".anh-e"); if (a) e.stopPropagation(); }, true);
