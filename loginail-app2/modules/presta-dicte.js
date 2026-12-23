/* ===== 23/12 (Marie : « je l'ai fait en photo et ça a pas marché […] il faut plutôt ajouter en mode dictée ») : DICTER SES PRESTATIONS =====
   Elle dit « pose gel, 1 h 30, 45 euros, remplissage, 1 h, 35 euros » : chaque prestation se range sous ses yeux, avec sa durée et son prix.
   Le même écran que la dictée des rendez-vous (rdv-dicte.js : les classes .dc / .dv) ; tout est lu ICI, dans le téléphone (gratuit, aucune IA).
   « J'ai fini » ouvre la fenêtre « Tes prestations » des premiers pas (premiers-pas-guide.js), tout coché : rien n'est enregistré sans elle.
   Règle : on n'invente jamais un prix. Pas dit = « Prix ? » en orange, et la case reste vide. */
(function () {
  /* ---------- lire ce qu'elle dit ---------- */
  const LP = () => window.LOGI_PRESTA || {};
  const plat = s => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const B = "(?<![\\p{L}\\d])", F = "(?![\\p{L}\\d])";
  const re = (x, f) => new RegExp(B + "(?:" + x + ")" + F, f || "giu");

  /* « quarante-cinq », « cent vingt », « quatre-vingt-dix » → 45, 120, 90 (« un / une » reste un mot, sauf devant heure ou euro) */
  const U = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, vingts: 20, trente: 30, quarante: 40, cinquante: 50, soixante: 60 };
  const u9 = "(?:une?|deux|trois|quatre|cinq|six|sept|huit|neuf)", u19 = "(?:dix[- ](?:sept|huit|neuf)|dix|onze|douze|treize|quatorze|quinze|seize)", s = "(?:[- ]et[- ]|[- ])";
  const D99 = `(?:quatre[- ]vingts?(?:[- ](?:${u19}|${u9}))?|soixante(?:${s}(?:${u19}|${u9}))?|(?:vingt|trente|quarante|cinquante)(?:${s}${u9})?|${u19}|${u9})`;
  const NUM = `(?:(?:(?:deux|trois|quatre|cinq)[- ])?cents?(?:[- ]${D99})?|${D99})`;
  const valeur = t => { let x = t.toLowerCase().replace(/quatre[- ]vingts?/, "@80"), n = 0; const c = /^(?:(\S+)[- ])?cents?\b/.exec(x);
    if (c) { n = 100 * (c[1] ? U[c[1]] : 1); x = x.slice(c[0].length); }
    x.split(/[- ]+/).forEach(w => { n += w === "@80" ? 80 : U[w] || 0; }); return n; };
  const chiffres = T => T.replace(re(NUM), (m, p, tout) => /^une?$/i.test(m) && !/(?:niveau|num[ée]ro)\s$/i.test(tout.slice(0, p)) && !/^\s*(?:h(?:eures?)?|euros?|€)(?![\p{L}])/iu.test(tout.slice(p + m.length)) ? m : String(valeur(m)));

  /* les mots du métier que le téléphone entend de travers. Ici on ne parle QUE de prestations : pas de prénom à protéger. */
  function mots0(T) {
    const R = (x, y) => { T = T.replace(re(x), y); };
    T = T.replace(/[’`]/g, "'").replace(/[\u00a0\u202f]/g, " ");
    R("(?:r?emplis|rempli[ts]?|en\\s+plis?)[\\s-]*sages?|r?emplissages?|en\\s+plissages?", "remplissage");
    R("(?:semis?|demi|ce\\s+mi|c'est\\s+mi|si\\s+mi)[\\s-]+perman[ea]n(?:te?s?|s)?|semi[\\s-]*perm|vsp", "semi-permanent");
    R("(?:nails?|nel(?:le)?|n[ée]|nez|mail|naille)[\\s-]*(?:l'\\s*)?(?:arts?|lard)", "nail art");
    R("(?:poly|polly|poli|polie|paul\\s*y)[\\s-]*(?:gels?|g[èe]le|jel)", "polygel");
    R("(?:baby|b[ée]b[ée])[\\s-]*(?:boo?mers?|boumeurs?|boumers?)", "baby boomer");
    R("gagnages?|gu[ée]nages?|gaine?\\s+[âa]ges?", "gainage");
    R("franches?|frenche?s?|fr[eè]nche?", "french");
    R("sablons?|chablons?", "chablon");
    R("raisins?|r[ée]sines?", "résine");
    R("b[iy]\\s*abe?|biabs?|byabs?|b\\.?\\s?i\\.?\\s?a\\.?\\s?b\\.?", "BIAB");
    R("(?:gels?|jel|g[èe]le)[\\s-]*(?:x|ix|ixe)|g[ée]lix", "gel X");
    R("cat\\s*(?:eyes?|aill?es?|a[iïy]e?s?)|quatre\\s+ailes", "cat eyes");
    R("(manucures?)\\s+(?:rus|rousses?|ruses?|russes)", "$1 russe"); R("(?:quatre|cat|cape?|cab)[\\s-]*s(?:u|o|ou)l{1,2}e?s?", "capsules"); R("(?:baby|b[ée]b[ée])[\\s-]*(?:boum|boom)e?s?", "baby boomer");
    R("cromes?|cr[ôo]mes?|chromes?", "chrome");
    R("stra(?:ss?|ce)s?", "strass");
    R("d[ée]s?\\s+pos(?:e|er)|d[ée]pos[eé]e?s?|d[ée]poser", "dépose");
    R("p[ée]dis?cures?|p[ée]dicures?", "pédicure"); R("manucures?|manicures?|main\\s+cures?", "manucure");
    R("(d[ée]pose|remplissage|poses?|pauses?|poser)\\s+(?:ang[èe]l+[aei]?s?|en\\s+j'ai\\s+l[ea]?|(?:en\\s+|un\\s+|au\\s+)?(?:gels?|g[èe]l+es?|jel+e?s?))(?!\\s*x(?![\\p{L}]))", (m, p) => (/^[dr]/i.test(p) ? p : "pose") + " gel");
    R("pauses?|poser", "pose");
    return T;
  }

  /* ---------- 24/12 (Marie : « il faut vraiment que ce soit pose, P-O-S-E […] gel X, G-E-L-X […] exactement comme toi ») : RECONNAÎTRE AU SON ----------
     Le téléphone écrit des mots qui n'ont rien à voir mais qui SONNENT pareil (« aux Angèle » = pose en gel, « j'ai l'X » = gel X, « Félix » aussi).
     Chaque mot inconnu est transformé en son, puis comparé au vocabulaire des ongles ; assez proche = écrit juste. Un mot normal (LIBRE) n'est jamais touché. */
  const VOY = "aeiouyAIOE";
  function son(t) {
    let x = String(t).toLowerCase().replace(/œ/g, "e").replace(/[éèêë]/g, "E").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zE]+/g, " ").trim();
    return x.split(/ +/).map(w => {
      if (w === "x") return "iks"; if (w === "l" || w === "d" || w === "j" || w === "s" || w === "c") return w === "c" ? "s" : w; if (w === "et" || w === "les" || w === "des" || w === "mes" || w === "ses") return w[0] === "e" ? "e" : w[0] + "e";
      w = w.replace(/E/g, "é").replace(/(?:er|ez|ed)$/, m => w.length > 3 && !/[mv]er$/.test(w) ? "é" : m).replace(/([^aeiouyé])ent$/, "$1Aé".slice(0, 3)).replace(/(?:es|e)$/, m => w.length > 2 ? "" : m).replace(/([aeiouyénrl])(?:s|t|d|ts|ds|p)$/, "$1").replace(/ux$/, "u").replace(/(nt|nd)s?$/, "n");
      w = w.replace(/ph/g, "f").replace(/sch|sh|ch/g, "S").replace(/gn/g, "n").replace(/h/g, "").replace(/eau|au/g, "o").replace(/ou|oo/g, "U").replace(/oi/g, "wa").replace(/(?:ai|ei|ay|ey)n(?![aeiouyénAIO])|(?:i|y|u)[nm](?![aeiouyénmAIO])/g, "I").replace(/(?:a|e)[nm](?![aeiouyénmAIO])/g, "A").replace(/o[nm](?![aeiouyénmAIO])/g, "O")
        .replace(/ai|ei|ay|ey|é/g, "e").replace(/eu/g, "e").replace(/([aeiouyU])s(?=[aeiouyUAIO]|$)/g, "$1z").replace(/ss|sc(?=[eiy])|ç/g, "s").replace(/c(?=[eiy])/g, "s").replace(/qu|q|ck|c/g, "k").replace(/ge(?=[aoU])/g, "j").replace(/g(?=[eiyI])|j/g, "j").replace(/gu(?=[eiy])/g, "g").replace(/x/g, "ks").replace(/w(?!a)/g, "v").replace(/y/g, "i");
      return w.replace(/(.)\1+/g, "$1"); }).join("").replace(/(.)\1+/g, "$1");
  }
  /* [ce qu'on écrit, d'autres façons dont ça sonne] */
  const VOC = [["remplissage"], ["semi-permanent"], ["capsules"], ["chablon", "sablon"], ["gainage", "gain âge", "gaine âge", "gueinage"], ["manucure"], ["pédicure"], ["américaine"], ["polygel", "poli gel", "paulie gel"], ["acrygel", "acri gel"], ["acrylique"], ["résine"], ["dépose"], ["première pose"],
    ["BIAB", "biabe", "bi abe", "byabe", "viabe", "bil abe"], ["gel X", "gélix", "jélix", "gel ixe", "hélix", "félix"], ["en gel", "angèle"], ["french", "frenche", "franche", "frinche", "frèneche"], ["baby boomer", "bébé boumeur", "bébi boumeur", "babi boumeur"], ["nail art", "nel art", "nélar", "néle arte"], ["chrome", "crome"], ["strass", "strasse"], ["paillettes", "payettes"], ["stickers", "stikeur", "stiqueurs"],
    ["cat eyes", "quatailles", "cataïlle", "cat aille", "catail", "quatre ailes"], ["foil", "foïl", "foille", "foyle"], ["ombré"], ["stiletto", "stilétto"], ["ballerine"], ["amande"], ["builder", "bildeur", "bile d'heure"], ["rubber base", "reubeur baise", "robert baise", "robeur base", "rubeur base"], ["press-on", "press on", "pressonne", "presse on", "prestone"], ["popits", "popite", "pop ite"],
    ["vernis"], ["beauté des mains"], ["beauté des pieds"], ["paraffine"], ["gommage"], ["massage"], ["réparation"], ["renfort"], ["rallongement"], ["allongement"], ["extensions"], ["effet miroir"], ["effet velours"], ["aurora"], ["glazed donut", "glacé donut", "glaise donut", "glèzde donute", "glaise donutte"], ["stamping", "stampigne", "stampine"], ["aquarelle"], ["marbré"], ["encapsulage"], ["cuticules"], ["nettoyage"], ["bijoux"], ["décoration"], ["entretien"]];
  const SONS = VOC.flatMap(v => v.map((x, k) => ({ s: son(x), v: v[0], m: new Set(v[0].toLowerCase().split(/[\s-]+/)) })));
  const LIBRE = new Set((VOC.map(v => v[0]).join(" ") + " pose poses gel gels remplissages déposes capsule mains main pieds pied ongle ongles doigt doigts soin soins russe couleur couleurs unie uni simple simples complète complet complexe court courte courts courtes long longue longs longues moyen moyenne moyens niveau forme carré carrée effet miroir velours sucre fleur fleurs papillon coeur motif motifs dessin dessins noël halloween fraise fruit glacé glacée baby cat jet reine père mère fille duo solo atelier cadeau carte éclat supplément longueur changement incarné levée dentaires spécial spéciale urgence urgent domicile déplacement hydratant hydratante coco kit retouches ponçage pose polissage embout embouts callosités gel-coat protéine kératine traitement mini maxi demi-pose débutante modèle élève amie parrainage mariage mariée enfant enfants homme femme express classique naturel naturelle français française blanche blanc rose rouge nude noir mat matte brillant top base coat avec sans plus ou et en au aux de du des la le les un une par pour sur mon ma mes ton ta tes nouvelle nouveau cliente forfait pack duo spa bain vapeur masque huile limage lime coupe retouche retrait repose reconstruction cassé cassé cassée dégradé dégradée semaine semaines mois jour jours extérieure extérieur autre salon concurrente rallonge taille numéro premier première deuxième deux trois main-pied jambe massage relief 3d tout toute toutes petit petite grand grande " +
    "je j'ai fais fait c'est ça ca coûte coute dure prend vaut prix tarif durée environ minimum euh heu hum ben bah bon alors donc coup genre bref voilà tu vois sais aussi ok hein quoi merci puis ensuite après apres non pardon plutôt plutot enfin attends attend oui bonjour prestation prestations option options efface effacer supprime supprimer annule enlève ajoute rajoute mets note partir dès gratuit gratuite offert offerte chaque unité il y a on qui est à que dans pendant compte propose facture demande prends dernier dernière tromper trompé trompée me suis regarde carte ma attends l'ongle ongle l'unité s'il te plaît ").toLowerCase().split(/[\s-]+/).filter(Boolean));
  const COUPE = new Set("heure heures h euro euros balles minute minutes min mn demi demie quart quarts moins efface supprime annule non pardon puis ensuite avec sans par partir cent cents".split(" ").concat(Object.keys(U)));
  function ecart(a, b, max) { if (Math.abs(a.length - b.length) > max) return 9; let v = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { const n = [i]; for (let j = 1; j <= b.length; j++) n[j] = Math.min(v[j] + 1, n[j - 1] + 1, v[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); v = n; } return v[b.length]; }
  const memo = new Map();
  const PRES = new Set(["AO", "OA", "AI", "IA", "fv", "vf", "bp", "pb", "kg", "gk", "td", "dt", "Sj", "jS", "sz", "zs", "SS"]);   /* deux débuts qui se confondent à l'oreille */
  function entendu(w) {   /* w : 1 à 4 mots. Un mot normal qui n'est pas dans ce qu'on propose (« les », « je ») : il faut le son EXACT */
    if (memo.has(w)) return memo.get(w); const a = son(w), M = w.toLowerCase().split(/[\s-]+/), n = M.length; let r = null, m = 9;
    if (a.length >= 3) SONS.forEach(x => { if (x.s.length < 5 && n > 1) return; const libre = M.some(y => LIBRE.has(y) && !x.m.has(y));
      const max = libre ? 0 : x.s.length >= 9 ? 2 : x.s.length >= 5 || (x.s.length === 4 && (a[0] === x.s[0] || PRES.has(a[0] + x.s[0]))) ? 1 : 0, d = ecart(a, x.s, max); if (d <= max && d < m) { m = d; r = x.v; } });
    if (memo.size > 3000) memo.clear(); memo.set(w, r ? { v: r, d: m } : null); return memo.get(w);
  }
  function auSon(T) {
    return T.replace(/[\p{L}'][\p{L}'\-]*(?: +[\p{L}'][\p{L}'\-]*)*/gu, suite => {
      const W = suite.split(/ +/), R = []; let i = 0;
      while (i < W.length) { let b = null, nb = 1;
        for (let n = Math.min(4, W.length - i); n >= 1; n--) { const g = W.slice(i, i + n), p = g.map(x => x.toLowerCase()); if (p.some(x => COUPE.has(x))) continue;
          const L = p.filter(x => LIBRE.has(x) || LIBRE.has(x.replace(/s$/, "")) || x.split("-").every(y => LIBRE.has(y))).length; if (L && n === 1) continue;
          const e = entendu(g.join(" ")); if (e && !(L === n && e.d) && (!b || e.d < b.d)) { b = e; nb = n; } }
        R.push(b ? b.v : W[i]); i += nb; }
      return R.join(" "); });
  }
  /* « aux Angèle » : le mot d'avant a été avalé. Tout seul au début, « Angèle » ou « au gel » ne peut être que « pose gel ». */
  function metier(T) {
    const D0 = "(?<=^|\\n|[\\d€,.;]\\s*|(?<![\\p{L}])(?:euros?|heures?|h|minutes?|min|demie?|quart|puis|ensuite|et|la|une|ma|alors|euh|fais|fait|ongle)\\s+)", ANG = "(?:en\\s+gels?|ang[èe]l+[aei]?s?|en\\s+g[èe]les?|un\\s+gel|anges?)";
    T = T.replace(/[’`]/g, "'").replace(new RegExp(D0 + "(?:(?:aux?|hauts?|oh|[oôh]|eaux?|poste?s?|bosse|grosse?|chose|cause|peaux?|pots?|prose|beaux?|dose|rose|pousse|posent|posez|pauline)\\s+)?" + ANG + F, "giu"), "pose gel")
      .replace(new RegExp(D0 + "(?:aux?|oh|eaux?|peaux?|pots?|poste?s?|chose|cause|pousse)\\s+(gels?|g[èe]les?|jel|g[ée]lix|polygel|am[ée]ricaines?|capsules?)" + F, "giu"), "pose $1");
    /* un mot sans rapport devant « en gel » (« hop Angèle ») : c'était « pose » */
    T = mots0(auSon(mots0(T))).replace(/(\p{L}[\p{L}'\-]*)\s+en gelé?e?s?(?!\p{L})/giu, (m, a) => { const w = plat(a); return VOCS.has(w) || VOCS.has(w.replace(/s$/, "")) ? a + " gel" : /^(?:et|puis|ensuite|la|une|le|ma|euh|alors|fais|fait|euros?|heures?|minutes?|h|demie?|quart|avec|sans|plus)$/.test(w) ? a + " pose gel" : "pose gel"; });
    return T;
  }
  /* la phrase en grand : ce qu'elle a dit, écrit juste (« pose gel 1 h 30 45 € ») */
  const joli = t => chiffres(metier(t)).replace(/(\d+)\s*(?:heures?|h)(?![\p{L}])\s*/giu, "$1 h ").replace(/ h\s+et\s+demie?(?![\p{L}])/giu, " h 30").replace(/ h\s+et\s+quart(?![\p{L}])/giu, " h 15").replace(/[\s,]*(?<![\d,.])(\d+(?:[.,]\d+)?)\s*(?:euros?|€)(?![\p{L}])/giu, (m, p, q) => (q ? ", " : "") + p + " €").replace(/(\d+)\s*(?:minutes?|mn)(?![\p{L}])/giu, "$1 min").replace(/\s+/g, " ").trim();
  window.__joliPresta = joli;
  /* le téléphone hésite entre plusieurs phrases : on garde celle où il y a le plus de mots des ongles (à égalité, sa première) */
  const VOCS = new Set(VOC.flatMap(v => plat(v[0]).split(" ")).concat("pose", "gel", "capsule", "semi", "mains", "pieds", "russe", "soin", "ongle"));
  const note = t => { const w = plat(t).split(" "); return w.filter(x => VOCS.has(x)).length; };
  const meilleure = r => { let b = r[0].transcript; for (let i = 1; i < r.length; i++) if (note(r[i].transcript) > note(b)) b = r[i].transcript; return b; };

  /* le début d'une nouvelle prestation, quand elle n'a dit ni prix ni durée pour celle d'avant */
  const TETE = "(?:remplissage|manucure|p[ée]dicure|d[ée]pose|gainage|beaut[ée]s?\\s+des|r[ée]paration|soin|poses?|semi-permanent|BIAB|french|nail art|baby boomer|chrome|strass|cat eyes)";
  const LIE = /(?:^|\s)(?:et|avec|sans|ou|plus|\+|de|en|sur|du|des|premi[eè]re|nouvelle)(?:\s+(?:la|le|les|une?))?$/i;
  function separe(t, ligne) {   /* « pose gel remplissage gel et la dépose » → 3 */
    const R = [];
    t.split(/(?<!\p{L})(?:(?:et\s+)?(?:puis|ensuite|apr[èe]s)(?!\p{L})|et\s+aussi(?!\p{L})|et\s+(?=(?:la|le|les|une?)\s))/iu).forEach(m => {
      let deb = 0; const x = re(TETE); let k;
      while ((k = x.exec(m))) { const av = m.slice(deb, k.index).trim(); if (!propre(av) || LIE.test(av)) continue;
        /* « pose gel french », « manucure semi-permanent », « dépose pose » : un seul nom ; seuls ces mots-là coupent */
        const h = plat(k[0]); if (/^(?:french|nail art|baby boomer|chrome|strass|cat eyes|biab)$/.test(h) || (h === "semi permanent" && /(?:pose|manucure|pedicure|remplissage|vernis|mains|pieds)$/.test(plat(av)))) continue;
        R.push(m.slice(deb, k.index)); deb = k.index; }
      R.push(m.slice(deb)); });
    return R.map(propre).filter(Boolean);
  }
  /* les mots de tous les jours, enlevés partout ; les petits mots, enlevés au bord du nom seulement */
  const DIT = re("[çc]a\\s+(?:co[uû]te|fait|dure|prend|vaut|va)|c'est(?:\\s+[àa])?|c'[ée]tait|je\\s+(?:le|la|les)?\\s*(?:fais|fait|prends|propose|facture|demande|mets|compte|vends)|j'ai|il\\s+y\\s+a|y\\s+a|on\\s+a|qui\\s+(?:dure|co[uû]te|est|fait)|au\\s+prix\\s+de|(?:le|son|au)\\s+(?:prix|tarif)(?:\\s+est)?|prix|tarif|(?:la\\s+|une\\s+|sa\\s+)?dur[ée]e|pendant|environ|[àa]\\s+peu\\s+pr[èe]s|compte[rz]?|euh+|heu+|hum+|ben|bah|bon|alors|donc|du\\s+coup|genre|bref|voil[àa]|tu\\s+(?:vois|sais)|aussi|ok|hein|quoi|merci|bonjour|pareil(?:le)?|co[uû]te|dure|vaut|prestations?|options?|ajoute[rz]?|rajoute[rz]?|mets|note[rz]?|en\\s+tout|minimum|[àa]\\s+chaque\\s+fois");
  const BORD = "et|en|de|du|des|d'|[àa]|au|aux|le|la|les|l'|une?|pour|avec|sur|mon|ma|mes|ses|plus|puis|ensuite|apr[èe]s|l[àa]|que|qui|dans|je|on|oui|ou";
  const bord0 = new RegExp("^(?:[\\s,.;:!?\\-–+]+|(?:" + BORD + ")(?![\\p{L}'])|(?:d'|l'))+", "iu"), bord1 = new RegExp("(?:[\\s,.;:!?\\-–+]+|(?<![\\p{L}\\-])(?:" + BORD + "))+$", "iu");
  function propre(t) { let x = t.replace(DIT, " ").replace(/[,;:.!?]+/g, " ").replace(/\s+/g, " ").trim(), a; do { a = x; x = x.replace(bord0, "").replace(bord1, "").trim(); } while (x !== a); return x; }

  /* son nom comme il est écrit partout dans Loginail (« pose en gel » → « Pose gel ») ; rien de connu = ses mots à elle */
  const VIDE = new Set("de du des en la le les et au aux a l d une un".split(" "));
  const cle = n => plat(n).split(" ").filter(w => !VIDE.has(w)).map(w => w.length > 3 ? w.replace(/s$/, "") : w).sort().join(" ");
  const HAB = [["Pose gel", 90], ["Remplissage gel", 90], ["Pose capsules", 120], ["Gainage", 60], ["Semi-permanent", 45], ["Manucure", 45], ["Pédicure", 45], ["Dépose", 30], ["BIAB", 60], ["Remplissage", 90], ["Pose américaine", 90]];
  const connus = () => { const L = LP(), c = f => L.catalogue ? L.catalogue(f) : []; return HAB.map(([nom, duree]) => ({ nom, duree })).concat(c("presta"), c("plus")); };
  function nomme(t) {
    let n = t.replace(/^(\p{L}+)s(?=\s|$)/u, (m, x) => /^(?:pose|remplissage|d[ée]pose|manucure|gainage|soin)$/i.test(x) ? x : m);
    if (/^semi$/i.test(n)) n = "semi-permanent"; if (/^poses?$/i.test(n) && /s$/i.test(t)) n = "dépose";
    const C = connus(), x = C.find(c => cle(c.nom) === cle(n));
    const nom = x ? x.nom : n[0].toUpperCase() + n.slice(1), opt = !!(LP().estPlusNom ? LP().estPlusNom(nom) : LP().estPlus && LP().estPlus({ nom }));
    /* la durée habituelle : la même prestation, sinon celle qui commence pareil */
    const p = x || C.filter(c => plat(nom).startsWith(plat(c.nom))).sort((a, b) => b.nom.length - a.nom.length)[0];
    return { nom, opt, hab: p && !opt === !(LP().estPlusNom && LP().estPlusNom(p.nom)) ? p.duree : opt ? 10 : 60 };
  }

  /* un prix, une durée, « par ongle », « à partir de », « efface », « non », ou un nombre tout seul */
  const G = new RegExp([
    "(?<eff>" + B + "(?:efface|supprime|annule|enl[èe]ve)[rz]?" + F + "(?:[- ](?:le|la|les|[çc]a)" + F + ")?(?:\\s*derni[èe]re?" + F + ")?)",
    "(?<non>" + B + "(?:(?:euh|enfin|ah|mais|oh|attends?)[\\s,]+)*(?:non|pardon|plut[oô]t|je\\s+me\\s+(?:suis\\s+)?tromp[ée]e?s?)" + F + "(?:[\\s,]+(?:non|pardon|plut[oô]t|enfin)" + F + ")*)",
    "(?<h>(?<![\\p{L}\\d.,])\\d{1,2})\\s*h(?:eures?)?(?![\\p{L}])(?:\\s*(?:(?<hq>et\\s+demie?|et\\s+quart|moins\\s+le\\s+quart|trois\\s+quarts?)" + F + "|(?:et\\s+)?(?<hm>[0-5]?\\d)(?!\\d|[.,]\\d|\\s*(?:€|euros?|balles))(?:\\s*(?:minutes?|mn|min)" + F + ")?))?",
    "(?<dq>" + B + "(?:une?\\s+)?(?:petite\\s+)?(?:demi[- ]heure|(?:(?:trois|3)\\s+quarts?|quart)\\s+d'heure)" + F + ")",
    "(?<m>(?<![\\p{L}\\d.,])\\d{1,3})\\s*(?:minutes?|mn|min)(?![\\p{L}])",
    "(?<des>" + B + "(?:[àa]\\s+partir\\s+d[e']|d[èe]s)" + F + "(?=\\s*\\d))",
    "(?<p>(?<![\\d.,]|(?!h)\\p{L})\\d{1,4}(?:[.,]\\d{1,2})?)\\s*(?:€|euros?(?![\\p{L}])|balles(?![\\p{L}]))(?:\\s*(?<pc>50|95|99)(?!\\d|\\s*(?:€|euros?|min|mn|h)))?",
    "(?<zero>" + B + "(?:gratuite?s?|offerte?s?)" + F + ")",
    "(?<ong>" + B + "(?:(?:par|chaque)\\s+(?:ongles?|doigts?)|[àa]?\\s*l'\\s*(?:ongle|doigt)|l'unit[ée])" + F + ")",
    "(?<seul>(?<![\\p{L}\\d.,]|(?:niveau|num[ée]ro|taille|forfait|palier|[ée]tape|n°|pack)\\s)\\d{1,3}(?:[.,]\\d{1,2})?)(?![\\p{L}\\d]|[.,]\\d|\\s*(?:mains?|pieds?|ongles?|doigts?|couleurs?|semaines?|jours?|D(?![\\p{L}])|%|dimensions?))"
  ].join("|"), "giu");
  const nb = x => Math.round(parseFloat(String(x).replace(",", ".")) * 100) / 100;

  /* « bonjour », « attends je regarde »… : sans prix ni durée, et aucun mot du métier = pas une prestation */
  const METIER = /ongl|\bpose|\bgel|remplis|semi|depos|repos|manuc|pedic|gain|beaut|soin|vernis|biab|capsul|chablon|americ|acryl|resin|polyg|builder|renfort|repar|extens|rallong|entretien|retouch|retrait|bapteme|forfait|massage|gommage|paraffin/;
  const metierOk = x => x.px != null || x.d != null || x.ong || x.opt || METIER.test(plat(x.nom));

  function lis(texte) {
    const L = []; let cur = null, att = {}, fix = false;
    const plein = x => x && (x.px != null || x.d != null || x.ong || x.seuls.length);
    const neuf = n => { const k = nomme(n); cur = Object.assign({ dit: n, px: null, d: null, ong: false, des: false, seuls: [] }, k, att); att = {}; L.push(cur); };
    const suite = n => { const v = Object.assign({}, nomme(cur.dit + " " + n)); cur.dit += " " + n; Object.assign(cur, v); };
    const met = (k, v) => { if (cur && (fix || cur[k] == null || cur[k] === false)) { cur[k] = v; if (k !== "des") fix = false; } else att[k] = v; };
    const nom = (t, deb) => {   /* du texte entre deux nombres ; deb = début d'une nouvelle phrase (elle a fait une pause) */
      if (!propre(t)) return; const N = separe(t);
      N.forEach((n, i) => {
        if (fix && cur && !i) { fix = false; if (!plein(cur)) { L.pop(); cur = null; } return neuf(n); }
        fix = false;
        if (cur && !plein(cur) && !i && !(deb && new RegExp("^" + TETE + F, "iu").test(n) && !/^(?:pose|d[ée]pose)$/i.test(cur.dit) && !LIE.test(cur.brut || "")) && !Object.keys(att).length) suite(n);
        else neuf(n); });
      if (cur) cur.brut = t.trim(); };
    metier(texte).split("\n").forEach(l => {
      l = chiffres(l); let i = 0, m, deb = true, saute = false; G.lastIndex = 0;
      const bout = t => { if (!saute) { nom(t, deb); if (propre(t)) deb = false; return; }
        /* « efface le remplissage » : celle-là ; « efface » tout court : la dernière */
        saute = false; const c = propre(t), x = c ? L.slice().reverse().find(y => (" " + plat(y.nom) + " ").includes(" " + plat(c) + " ")) : null;
        if (x) L.splice(L.indexOf(x), 1); else { L.pop(); if (c) { cur = null; nom(t, true); deb = false; return; } }
        cur = L[L.length - 1] || null; };
      while ((m = G.exec(l))) {
        const g = m.groups; bout(l.slice(i, m.index)); i = m.index + m[0].length;
        if (g.eff) { saute = true; att = {}; }
        else if (g.non) fix = true;
        else if (g.h) { let d = +g.h * 60; const q = plat(g.hq); if (/demi/.test(q)) d += 30; else if (/moins/.test(q)) d -= 15; else if (/trois/.test(q)) d += 45; else if (/quart/.test(q)) d += 15; else if (g.hm) d += +g.hm; if (d) met("d", d); }
        else if (g.dq) met("d", /demi/i.test(m[0]) ? 30 : /trois|3/i.test(m[0]) ? 45 : 15);
        else if (g.m) { if (+g.m) met("d", +g.m); }
        else if (g.des) met("des", true);
        else if (g.p) met("px", nb(g.p + (g.pc ? "." + g.pc : "")));
        else if (g.zero) met("px", 0);
        else if (g.ong) { if (cur) cur.ong = true; }
        else if (g.seul) { if (cur) cur.seuls.push(nb(g.seul)); }
      }
      bout(l.slice(i));
      /* elle redit un prix ou une durée, et rien derrière : c'est qu'elle corrige la dernière */
      if (cur && Object.keys(att).length) { Object.assign(cur, att); att = {}; }
    });
    /* un nombre dit tout seul : « pose gel 45 » = son prix ; « pose gel 1 h 30, 45 » aussi ; « pose gel 45 euros, 90 » = sa durée */
    L.forEach(x => { const q = x.seuls.slice(); if (x.px == null && x.d == null && q.length > 1) { q.sort((a, b) => a - b); x.px = q[0]; x.d = Math.round(q[1]); }
      else if (x.px == null && q.length) x.px = q[0]; else if (x.d == null && q.length && q[0] >= 5) x.d = Math.round(q[0]); });
    /* dite deux fois : une seule ligne, la dernière qui compte */
    const R = []; L.forEach(x => { const d = R.find(y => plat(y.nom) === plat(x.nom)); if (d) { if (x.px != null) { d.px = x.px; d.des = x.des; } if (x.d != null) d.d = x.d; d.ong = d.ong || x.ong; } else R.push(x); });
    return R.filter(metierOk).map(x => ({ nom: x.nom, px: x.px, d: x.d, hab: x.hab, opt: x.opt, ong: x.ong, des: x.des }));
  }
  window.__lisPrestas = lis;   /* pour les essais */

  if (typeof E === "undefined" || !E) return;
  const st = document.createElement("style");
  st.textContent = `
#E .dc.dp .dc-r{cursor:default}
#E .dc.dp .dc-r .q b{white-space:normal}
#E .dc.dp .dp-px{flex:none;font-size:17px;font-weight:500;font-variant-numeric:tabular-nums;color:var(--noir,#1F2B40);white-space:nowrap}
#E .dc.dp .dp-px small{font-size:13px;font-weight:400;color:var(--gris,#6E7A8E)}
#E .dc.dp .dp-px.dp-mq{font-weight:400;font-size:15px;color:#B45F0C}
#E .dc.dp .dp-txt{display:block;width:100%;box-sizing:border-box;min-height:108px;margin:0 0 14px;padding:16px;border:0;border-radius:18px;background:#fff;resize:none;outline:none;font:400 17px/1.45 Jost,sans-serif;color:var(--noir,#1F2B40)}
#E .dc.dp .dp-txt::placeholder{color:#8A95A8}
#E .dc.dp.clavier .dc-c{padding-bottom:60vh}`;
  document.head.appendChild(st);

  /* ---------- l'écran ---------- */
  let D = null, ecoute = null, GARDE = [];   /* GARDE : ce qu'elle a dit reste là tant que ce n'est pas enregistré (« Fermer » par erreur ne perd rien) */
  const CAP = window.Capacitor, NATIF = !!(CAP && CAP.isNativePlatform && CAP.isNativePlatform()), OUTIL = NATIF && CAP.Plugins && CAP.isPluginAvailable && CAP.isPluginAvailable("Dictee") ? CAP.Plugins.Dictee : null;
  const Reco = !NATIF && window.isSecureContext && (window.SpeechRecognition || window.webkitSpeechRecognition);
  const VOIX = !!(OUTIL || Reco), $d = q => D.z.querySelector(q);
  const prixE = v => v === 0 ? "Offert" : String(v).replace(".", ",") + " €";

  /* o.fini(liste) : « J'ai fini » ; o.ecrire() : elle préfère cocher à la main */
  window.ouvreDictePrestas = function (o) {
    if (D) return; E.scrollTop = 0;
    const z = document.createElement("div"); z.className = "dc dv dp" + (VOIX ? "" : " clavier"); z.setAttribute("role", "dialog"); z.setAttribute("aria-label", "Dicter tes prestations");
    z.innerHTML = `<div class="dc-h"><button data-dp="ecrire">À la main</button><button data-dp="x">Fermer</button></div>
      <div class="dc-t"><h2>Dis-moi tes prestations</h2><p>Le nom, la durée, le prix</p></div>
      <div class="dc-c" id="dp-c">${VOIX ? '<p class="dv-dit" id="dp-dit" aria-live="polite"></p>' : '<textarea class="dp-txt" id="dp-txt" placeholder="Pose gel, 1 h 30, 45 euros. Remplissage, 1 h, 35 euros." aria-label="Tes prestations" spellcheck="false"></textarea>'}<div id="dp-l"></div></div>
      <div class="dc-b">${VOIX ? `<div class="dv-ondes" id="dp-o" aria-hidden="true">${"<i></i>".repeat(7)}</div>` : ""}<button class="btn" data-dp="fini" id="dp-ok"></button><p class="dv-aide" id="dp-aide"></p></div>`;
    E.appendChild(z); D = { z, o: o || {}, lignes: VOIX ? GARDE.slice() : [], liste: [], vus: 0, derniere: "" }; if (!VOIX) $d("#dp-txt").value = GARDE.join("\n"); montre("");
    requestAnimationFrame(() => requestAnimationFrame(() => z.classList.add("on")));
    if (VOIX) ecouter(); else { const t = $d("#dp-txt"); t.addEventListener("input", () => montre("")); t.addEventListener("blur", () => { if (D && t.value.trim()) t.value = t.value.split("\n").map(joli).join("\n"); });   /* corrigé quand elle a fini : jamais pendant que le clavier écrit */ try { t.focus({ preventScroll: true }); } catch (e) {} }
  };
  window.ouvreDictePrestas.oublie = () => { GARDE = []; };   /* enregistré : on repart à zéro la prochaine fois */
  function ferme() { stop(); if (!D) return; GARDE = VOIX ? D.lignes.concat(D.enCours || []) : $d("#dp-txt").value.split("\n").filter(l => l.trim()); const z = D.z; D = null; z.classList.remove("on"); if (z.contains(document.activeElement)) document.activeElement.blur(); setTimeout(() => z.remove(), 420); }

  function montre(enCours) {
    if (!D) return; D.enCours = (enCours || "").trim(); const T = VOIX ? D.lignes.concat((enCours || "").trim() || []).join("\n") : $d("#dp-txt").value;
    D.liste = lis(T); const n = D.liste.length;
    if (VOIX) { const p = $d("#dp-dit"), b = joli((enCours || "").trim() || D.derniere);
      p.classList.toggle("ex", !b); p.classList.toggle("passe", !!b && !enCours);
      p.textContent = b ? (b.length > 56 ? "…" + b.slice(-54).replace(/^\S*\s/, "") : b) : "« Pose gel, 1 h 30, 45 euros »"; }
    $d("#dp-l").innerHTML = n ? `<div class="dc-l">${D.liste.map((x, i) => { const der = i === n - 1 && !!(VOIX ? enCours : 0);   /* celle qu'elle est en train de dire : on attend la suite avant de demander le prix */
      return `<div class="dc-r${i >= D.vus ? " dv-n" : ""}${i === n - 1 ? " dv-d" : ""}"><span class="q"><b>${esc(x.nom)}</b><span>${x.d ? duree(x.d) : der ? "…" : duree(x.hab) + ", à vérifier"}</span></span>${x.px != null ? `<span class="dp-px">${x.des ? "<small>dès</small> " : ""}${prixE(x.px)}${x.ong ? " <small>par ongle</small>" : ""}</span>` : `<span class="dp-px${der ? "" : " dp-mq"}">${der ? "…" : "Prix ?"}</span>`}</div>`; }).join("")}</div>` : "";
    D.vus = n;
    const d = $d(".dv-d"), c = $d("#dp-c");
    if (d && VOIX) { const a = d.getBoundingClientRect(), b = $d(".dc-b").getBoundingClientRect(); if (a.bottom > b.top - 8) c.scrollTop += a.bottom - b.top + 16; }
    bouton();
  }
  function bouton() {
    if (!D) return; const b = $d("#dp-ok"), n = D.liste.length, a = $d("#dp-aide");
    b.textContent = n ? `J’ai fini, voir ${n > 1 ? "les " + n + " prestations" : "la prestation"}` : !VOIX ? "Dis ou écris tes prestations" : ecoute ? "Je t’écoute…" : "Parler";
    b.disabled = !VOIX && !n; b.classList.toggle("dv-attend", VOIX && !n && !!ecoute);
    a.innerHTML = !VOIX ? "Touche le micro de ton clavier et parle" : ecoute ? (n ? "Une erreur ? Dis « efface »" : "Prends ton temps, je range au fur et à mesure") : n ? '<button data-dp="mic">Continuer à parler</button>' : "";
    const o = $d("#dp-o"); if (o) o.classList.toggle("on", !!ecoute);
  }

  /* ---------- l'écoute : la même que pour les rendez-vous (Safari, ou l'outil « Dictee » de l'appli iPhone) ---------- */
  let onde; function vibre(force) { const o = D && $d("#dp-o"); if (!o) return;
    [...o.children].forEach((i, k) => { i.style.transform = `scaleY(${(.25 + (force == null ? Math.random() : force * (.6 + .4 * Math.random())) * (1 - Math.abs(k - 3) * .16)).toFixed(2)})`; });
    clearTimeout(onde); onde = setTimeout(() => [...o.children].forEach(i => { i.style.transform = ""; }), 260); }
  function stop() { const e = ecoute; ecoute = null; if (e) try { e.stop(); } catch (x) {} }
  function sansMicro(raison) { stop(); if (!D) return;
    dit(raison === "coupe" ? "Je n’écoute plus. Touche pour continuer à parler" : raison === "indispo" ? "La dictée ne répond pas. Vérifie ta connexion, ou ajoute-les à la main" : NATIF ? "Autorise le micro : Réglages de l’iPhone, puis Loginail" : "Autorise le micro dans les réglages, ou ajoute-les à la main"); montre(""); }
  async function ecouter() {
    if (ecoute || !D) return; let enCours = "", rates = 0;
    const recoit = (t, fini) => { if (!D) return; rates = 0; t = t.trim(); if (t) D.derniere = t; if (fini) { if (t) D.lignes.push(t); enCours = ""; } else enCours = t; montre(enCours); };
    if (OUTIL) {
      const l = [], moi = ecoute = { stop() { l.forEach(x => x.remove && x.remove()); OUTIL.arreter().catch(() => {}); } };
      try {
        l.push(await OUTIL.addListener("texte", e => { if (ecoute === moi) recoit(e.texte || "", !!e.fini); }), await OUTIL.addListener("niveau", e => { if (ecoute === moi) vibre(e.niveau); }), await OUTIL.addListener("erreur", e => { if (ecoute === moi) sansMicro(e && e.raison); }));
        if (ecoute !== moi) { l.forEach(x => x.remove && x.remove()); return; }   /* fermé pendant qu'on préparait le micro : on n'écoute pas */
        await OUTIL.ecouter({ langue: "fr-FR", mots: [...new Set(["pose en gel", "pose gel", "gel X", "remplissage gel"].concat(VOC.map(v => v[0]), connus().map(x => x.nom)))].slice(0, 100) });
        if (ecoute !== moi) OUTIL.arreter().catch(() => {});
      } catch (x) { if (ecoute === moi) sansMicro(x && x.code); }
      return bouton();
    }
    const lance = () => {
      const rc = new Reco(); rc.lang = "fr-FR"; rc.continuous = true; rc.interimResults = true; rc.maxAlternatives = 5; let faits = 0;
      const moi = ecoute = { stop() { try { rc.stop(); } catch (x) {} } };
      rc.onresult = e => { if (ecoute !== moi) return; vibre(); let t = ""; for (let i = faits; i < e.results.length; i++) { if (e.results[i].isFinal) { faits = i + 1; recoit(meilleure(e.results[i]), true); t = ""; } else t += e.results[i][0].transcript; } if (t) recoit(t, false); };
      rc.onerror = e => { if (ecoute === moi && /not-allowed|service|audio-capture/.test(e.error || "")) sansMicro(); };
      /* Apple coupe au bout d'une minute ou d'un silence : ce qui était en cours est gardé, et on réécoute */
      rc.onend = () => { if (ecoute !== moi) return; if (enCours) { D.lignes.push(enCours); enCours = ""; montre(""); } if (++rates > 8) { ecoute = null; return bouton(); } lance(); };
      try { rc.start(); } catch (x) { ecoute = null; }
    };
    lance(); bouton();
  }

  E.addEventListener("click", e => {
    if (!D || !D.z.contains(e.target)) return; const b = e.target.closest("button"); if (!b) return; e.stopPropagation();
    const a = b.dataset.dp, o = D.o;
    if (a === "x") return ferme();
    if (a === "mic") return void ecouter();
    if (a === "ecrire" || (a === "fini" && D.liste.length)) { montre(D.enCours); const L = D.liste; ferme(); return L.length ? o.fini && o.fini(L) : o.ecrire && o.ecrire(); }   /* « À la main » garde ce qui est déjà dit */
    if (a === "fini" && !ecoute) ecouter();
  }, true);
})();
