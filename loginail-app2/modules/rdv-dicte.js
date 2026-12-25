/* ===== 03/12 soir · D208 (Marie : « beaucoup plus pro, beaucoup plus Apple, beaucoup plus simple […] elles vont avoir la flemme de tout recopier »,
   puis « Code-la directement ») : DICTER OU COLLER SES RENDEZ-VOUS DÉJÀ PRÉVUS (remplace la « recopie rapide » une par une) =====
   « Tes rendez-vous » : elle DICTE (micro du clavier de l'iPhone) ou COLLE le texte de son ancien agenda, tout d'un coup.
   L'appli lit le texte ICI, dans le téléphone (aucune IA payante, rien n'est envoyé) : les jours, les heures, ses clientes, ses prestations.
   Puis une liste propre à vérifier, et un seul bouton : « Ajouter les N rendez-vous ». */
(function () {
  if (typeof E === "undefined" || !E) return;
  const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const MOIS = ["janvier", "fevrier", "mars", "avril", "mai", "juin", "juillet", "aout", "septembre", "octobre", "novembre", "decembre"];
  const MOISA = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const VIDES = new Set("de du la le les des et avec pour chez a au aux rdv rendez vous puis ensuite apres une un madame mme mlle cliente clientes h heure heures sur en the l d s y elle il ok alors donc ca qui euh heu hum ben bah ah oui non voila bonjour prochain prochaine semaine encore aussi c\'est est j\'ai ai on vient vers partir jusqu\'a jusqu note mets ajoute rajoute matin soir faut faire voudrait veut".split(" "));
  const st = document.createElement("style");
  st.textContent = `
#E .dc{position:absolute;inset:0;z-index:80;background:var(--creme,#EEF3F8);display:flex;flex-direction:column;transform:translateY(100%);transition:transform .42s cubic-bezier(.32,.72,0,1)}
#E .dc.on{transform:none}
#E .dc-h{display:flex;align-items:center;justify-content:space-between;padding:calc(env(safe-area-inset-top,0px) + 14px) 16px 0}
#E .dc-h button{height:34px;border:0;background:none;font:inherit;font-size:16px;color:var(--v-acc,#2F4C7A);padding:0 4px;cursor:pointer}
#E .dc-h button[hidden]{visibility:hidden;display:block}
#E .dc-t{padding:6px 20px 0}
#E .dc-t h2{margin:0;font:700 30px/1.1 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;color:var(--noir,#1F2B40)}
#E .dc-t p{margin:6px 0 0;font-size:15px;line-height:1.4;color:var(--gris,#6E7A8E)}
#E .dc-c{flex:1;overflow-y:auto;padding:16px 16px calc(env(safe-area-inset-bottom,0px) + 100px);-webkit-overflow-scrolling:touch}
#E .dc-zone{position:relative;background:#fff;border-radius:18px;box-shadow:0 1px 0 rgba(31,43,64,.04)}
#E .dc-zone textarea{display:block;width:100%;min-height:230px;border:0;background:none;resize:none;padding:16px 16px 44px;font:inherit;font-size:16px;line-height:1.5;color:var(--noir,#1F2B40);border-radius:18px;outline:none}
#E .dc-zone textarea::placeholder{color:#A9B3C2}
#E .dc-micro{position:absolute;left:16px;bottom:12px;display:flex;align-items:center;gap:6px;font-size:13px;color:var(--gris,#6E7A8E);pointer-events:none}
#E .dc-micro svg{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round}
#E .dc-ex{display:block;margin:14px auto 0;border:0;background:none;font:inherit;font-size:14px;color:var(--v-acc,#2F4C7A);cursor:pointer}
#E .dc-b{position:absolute;left:0;right:0;bottom:0;padding:22px 16px calc(env(safe-area-inset-bottom,0px) + 16px);background:linear-gradient(to bottom,transparent,var(--creme,#EEF3F8) 22px);transition:opacity .2s}
#E .dc-b .btn{width:100%;height:52px;transition:opacity .2s,transform .1s}
#E .dc-b .btn:active{transform:scale(.98)}
#E .dc-b .btn:disabled{opacity:1;background:#C3CCDA;color:#fff}
#E .dc-j{margin:18px 4px 6px;font-size:13px;letter-spacing:.02em;text-transform:uppercase;color:var(--gris,#6E7A8E)}
#E .dc-j:first-child{margin-top:2px}
#E .dc-l{background:#fff;border-radius:14px;overflow:hidden}
#E .dc-r{display:flex;align-items:center;gap:14px;width:100%;min-height:58px;padding:9px 14px;border:0;background:none;font:inherit;color:inherit;text-align:left;cursor:pointer;transition:background .15s}
#E .dc-r:active{background:rgba(31,43,64,.05)}
#E .dc-r + .dc-r,#E .dc-r + .dc-x,#E .dc-x + .dc-r{box-shadow:inset 0 1px 0 rgba(31,43,64,.08)}
#E .dc-r .h{flex:none;width:46px;font-size:16px;font-variant-numeric:tabular-nums;color:var(--noir,#1F2B40)}
#E .dc-r .q{flex:1;min-width:0}
#E .dc-r .q b{display:block;font-weight:500;font-size:16px;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#E .dc-r .q span{display:block;font-size:13.5px;line-height:1.3;color:var(--gris,#6E7A8E);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#E .dc-r .q span.manque{color:#C26A12}
#E .dc-r .q span,#E .dc-r .q b{border:0!important;background:none!important;padding:0!important;margin:0!important;height:auto!important;min-height:0!important;width:auto!important;border-radius:0!important;box-shadow:none!important}
#E .dc-r .tag{flex:none;font-size:12px;color:var(--gris,#6E7A8E)}
#E .dc-r .pt{flex:none;width:8px;height:8px;border-radius:50%;background:#E8912D}
#E .dc-x{padding:4px 14px 14px;animation:dcx .25s cubic-bezier(.2,.8,.2,1)}
@keyframes dcx{from{opacity:0}}
#E .dc-x .lab2{margin:6px 0 8px}
#E .dc-ch{display:flex;flex-wrap:wrap;gap:6px}
#E .dc-ch button{height:34px;padding:0 12px;border-radius:999px;border:1px solid rgba(31,43,64,.14);background:#fff;font:inherit;font-size:14px;color:inherit;cursor:pointer}
#E .dc-ch button.on{background:var(--v-acc,#2F4C7A);border-color:transparent;color:#fff}
#E .dc-suppr{display:block;margin:12px 0 0;border:0;background:none;font:inherit;font-size:14px;color:#C0392B;padding:0;cursor:pointer}
#E .dc-note{margin:14px 6px 0;font-size:13px;line-height:1.45;color:var(--gris,#6E7A8E);text-align:center}
#E .dc-fait{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;height:100%;padding:0 30px 80px}
#E .dc-fait i{width:64px;height:64px;border-radius:50%;background:var(--v-acc,#2F4C7A);color:#fff;display:grid;place-items:center;animation:dcok .5s cubic-bezier(.3,1.4,.5,1)}
#E .dc-fait i svg{width:30px;height:30px;stroke:currentColor;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
#E .dc-fait h3{margin:18px 0 6px;font:700 24px/1.2 LoginailTitre,Jost,sans-serif;color:var(--noir,#1F2B40)}
#E .dc-fait p{margin:0;font-size:15px;line-height:1.45;color:var(--gris,#6E7A8E)}
@keyframes dcok{from{transform:scale(.4);opacity:0}}
@media (prefers-reduced-motion:reduce){#E .dc{transition:opacity .2s;transform:none;opacity:0}#E .dc.on{opacity:1}#E .dc-fait i,#E .dc-x{animation:none}}`;
  document.head.appendChild(st);

  /* ---------- lire le texte ----------
     03/12 soir (Marie : « faut vraiment que ce soit carré […] lundi 9 décembre, 11h30, Inès, pose gel ») :
     ce que la dictée de l'iPhone écrit vraiment : nombres en lettres (« onze heures et demie »), « 11 h 30 », « pause gel »,
     prénoms un peu déformés. Règle : on ne devine JAMAIS quand c'est douteux, on met la ligne en orange et on lui demande
     (2 clientes au même prénom, « lundi 9 » alors que le 9 est un mercredi, « 2 h » = 2 h du matin ou 14 h ?, prestation pas claire). */
  const sansAccent = s => s.split("").map(c => c.normalize("NFD")[0]).join("").toLowerCase();   /* même longueur que le texte */
  const j0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const plusJ = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const UNITE = { un: 1, une: 1, deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9 };
  const SIMPLE = { premier: 1, dix: 10, onze: 11, douze: 12, treize: 13, quatorze: 14, quinze: 15, seize: 16, vingt: 20, trente: 30, quarante: 40, cinquante: 50, midi: 12, minuit: 0, ...UNITE };
  const NUMW = "(?:(?:vingt|trente|quarante|cinquante)(?:[- ](?:et[- ])?(?:une?|deux|trois|quatre|cinq|six|sept|huit|neuf))?|dix[- ](?:sept|huit|neuf)|premier|une?|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize)";
  const enChiffre = w => { w = w.toLowerCase().replace(/-/g, " ").replace(/ et /g, " "); const p = w.split(/\s+/); return p.reduce((s, x) => s + (SIMPLE[x] ?? 0), 0); };
  const B = "(?<![\\p{L}\\d])", F = "(?![\\p{L}])";
  const JOURSX = "lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche";
  const MOISX = "janvier|f[ée]vrier|mars|avril|mai|juin|juillet|ao[uû]t|septembre|octobre|novembre|d[ée]cembre";
  /* 23/12 (Marie dit « pose en gel », l'iPhone écrit « pause Angèle ») : les mots du métier que le téléphone entend de travers.
     Un mot qui veut aussi dire autre chose (franche, sablon) n'est changé que si elle a cette prestation. */
  function metier(T) {
    const R = (re, f) => { T = T.replace(new RegExp(B + "(?:" + re + ")" + F, "giu"), f); };
    const a = re => prestasDispo().some(p => re.test(sansAccent(p.nom)));
    R("beaut[ée]s?\\s+(?:de\\s*mains?|des\\s+mains?)", "beauté des mains");   /* sinon « demain » change le jour */
    R("beaut[ée]s?\\s+(?:de|des)\\s+pieds?", "beauté des pieds");
    R("(?:r?emplis|rempli[ts]?|en\\s+plis?)[\\s-]*sages?|r?emplissages?|en\\s+plissages?", "remplissage");
    R("(?:semis?|demi|ce\\s+mi|c['’]est\\s+mi|si\\s+mi)[\\s-]+perman[ea]n(?:te?s?|s)?", "semi-permanent");
    R("(?:nails?|nel(?:le)?|n[ée]|nez|mail)[\\s-]*(?:l['’]\\s*)?(?:arts?|lard)", "nail art");
    R("(?:poly|polly|poli|polie|paul\\s*y)[\\s-]*(?:gels?|g[èe]le|jel)", "polygel");
    R("(?:baby|b[ée]b[ée])[\\s-]*(?:boo?mers?|boumeurs?|boumers?)", "baby boomer");
    R("gagnages?|gu[ée]nages?|gaine\\s+[âa]ges?", "gainage");
    if (a(/french/)) R("franches?|frenche?s?|fr[eè]nche?", "french");
    if (a(/chablon/)) R("sablons?|chablons?", "chablon");
    if (a(/resine/)) R("raisins?|r[ée]sines?", "résine");
    if (a(/depose/)) R("(?:des|d[èe]s|de)\\s+(?:poses?|pauses?)(?!\\s+(?:en\\s+)?(?:gels?|ang))|d[ée]pos[eé]e?s?|d[ée]poser", "dépose");
    /* « pose en gel » : pause Angèle, pose angel, pause en gèle… Si elle a une cliente Angèle et que personne d'autre n'est dit sur la ligne, on garde Angèle */
    const angele = clientes().some(c => /^angel/.test(sansAccent(c.prenom || "")));
    R("(d[ée]pose|remplissage|poses?|pauses?|poser|pos[ée]e?s?|posent)\\s+(?:(ang[èe]l+e?s?)|(?:en\\s+|un\\s+)?(?:gels?|g[èe]l+es?|jel+e?s?))", (m, p, ang, pos) => {
      if (ang && angele) {
        const l0 = T.lastIndexOf("\n", pos) + 1, l1 = T.indexOf("\n", pos), reste = (T.slice(l0, pos) + " " + T.slice(pos + m.length, l1 < 0 ? undefined : l1)).replace(new RegExp(B + "(?:" + JOURSX + "|" + MOISX + "|demain|aujourd['’]hui|midi|heures?|" + NUMW + ")" + F + "|\\d+\\s*h?\\s*\\d*", "giu"), " ");
        if (!quiDans(reste, sansAccent(reste))) return m;
      }
      return (/^(?:d|r)/i.test(p) ? p : "pose") + (ang || /\s(?:en|un)\s/i.test(m) ? " en" : "") + " gel";
    });
    R("pauses?(?=\\s+(?:am[ée]ricaine|capsules?|semi|vernis?|chablon|r[ée]sine|acrylique|polygel|french|compl[èe]te))", "pose");
    return T;
  }
  /* 23/12 (Marie : « les mots en mode bref, du coup… faut vraiment que tout soit pris en compte ») : les mots de tous les jours, jamais un NOUVEAU prénom.
     Une cliente déjà dans sa liste est toujours reconnue, même si elle s'appelle comme un de ces mots. */
  const BANAL = new Set(("bref coup fait faits genre enfin bon bonne bien voila quoi truc machin chose choses style tiens tenez allez allo hop hein mdr carrement clairement franchement honnetement normalement justement voire peut-etre peut etre sinon sauf surtout seulement juste presque environ pile exactement plutot pardon desole desolee merci plait plaît svp revoir salut coucou attends attend attendez minute minutes seconde secondes euros euro balles " +
    "je j tu il ils elles nous moi toi lui leur leurs me m te t se ce c cet cette ces ca cela ceci qu que qui quoi dont ou mon ma mes ton ta tes son sa ses notre votre vos nos s'il s'appelle appelle appellera t'as t'es n n'a n'est pas plus moins tres trop peu beaucoup tout tous toute toutes rien aucun aucune autre autres meme memes pareil idem " +
    "suis es sont etait etaient sera seront serait as avons avez ont avait aura auront aurait vais vas va vont allait aller fais font faite faites fera ferai viennent viendra viendrait venir venait passe passera passer veulent veux vouloir voulait peux pouvoir pourra pourrait doit dois doivent devait crois pense penses sais sait savoir vois voit voir regarde regarder dis dit dire disait mettre met mettra ajouter rajouter marque marquer inscris inscrire bloque reserve reserver reserves prend prends prendre prendra prevu prevue prevoir confirme confirmer annule annuler efface effacer supprime supprimer change changer decale decaler deplace rappelle rappeler revient revenir reviendra recommence commence commencer commencera finit fini finir termine arrive arriver arrivera reste rester garde donne parle ecoute oublie oublier trompe trompee cherche demande faudra faudrait paye payee payer paie regle reglee doit " +
    "nouvelle nouveau nouvelles ancienne ancien habituelle habituee reguliere premiere premier deuxieme troisieme derniere dernier petite petit grande grand jeune vieille dame fille femme copine amie ami soeur mere maman pere papa frere cousine tante niece belle-soeur belle-mere voisine collegue patronne fiancee mariee enceinte personne personnes gens client clients " +
    "jour jours mois an ans annee semaines weekend week-end lendemain veille midi minuit aprem apres-midi apres apres-demain avant pendant depuis vers entre jusque dans dedans dehors chez sous contre sans comme car mais donc or ni si parce puisque quand lorsque alors ainsi aussi toujours jamais souvent parfois deja maintenant tard tot heure demi demie quart quarts fois tour debut milieu fin " +
    "dure duree durera long longue court courte rapide vite couleur couleurs rouge bleu bleue vert verte noir noire blanc blanche nude beige dore doree argent paillettes paillette deco decoration motif motifs forme carre carree amande ballerine longueur casse cassee reparation reparer cadeau carte acompte message telephone numero portable adresse mail insta instagram photo " +
    "dejeuner mange manger repas dentiste medecin docteur ecole courses conge conges vacances ferme fermee fermer repos perso libre rendez-vous rendezvous planning agenda journee matinee soiree prestation prestations service seance un deux trois quatre cinq six sept huit neuf dix onze douze vingt trente quarante cinquante en y au du des d'accord accord ok okay ouais ouai nan nickel parfait super top cool").split(" "));
  const banal = w => BANAL.has(w) || VIDES.has(w) || JAMAIS_NOM.has(w) || w.split(/['-]/).filter(Boolean).every(x => x.length < 2 || BANAL.has(x) || VIDES.has(x));
  /* jamais un prénom */
  const JAMAIS_NOM = new Set("pose poses pause pauses gel gels remplissage depose semi permanent vernis french gainage polygel capsules capsule chablon resine acrylique ongle ongles mains pieds main pied beaute manucure".split(" "));
  const jm = d => " " + d.getDate() + "/" + (d.getMonth() + 1) + " ";
  function semaine(w, k) { const t = j0(), lun = plusJ(t, -((t.getDay() + 6) % 7)); return plusJ(lun, 7 * k + (w + 6) % 7); }   /* le jour w, k semaines après celle-ci */
  /* « lundi non mardi », « 9 h, enfin non, plutôt 10 h », « Léa non pardon Emma » : c'est la 2e qui compte */
  function corrige(T) {
    const RC = new RegExp("[,\\s]+(?:(?:euh|enfin|attends?|ah|mais|oh)[,\\s]+)*(?:non|pardon|plut[oô]t|je\\s+me\\s+(?:suis\\s+)?tromp[ée]e?s?)(?:[,\\s]+(?:non|pardon|plut[oô]t|euh|enfin|c['’]est|c['’][ée]tait|je\\s+me\\s+(?:suis\\s+)?tromp[ée]e?s?|[àa]|le|vers|plus))*[,\\s]+(?=[\\p{L}\\d])", "iu");
    return T.split("\n").map(l => { for (let k = 0; k < 6; k++) {
      const m = RC.exec(l); if (!m) break; let av = l.slice(0, m.index), ap = l.slice(m.index + m[0].length); const na = sansAccent(av), np = sansAccent(ap), mk = marqueurs(np)[0], A = marqueurs(na);
      const ote = x => { av = av.slice(0, x.a) + " " + av.slice(x.b); };
      if (mk && !np.slice(0, mk.a).trim()) { const x = A.filter(y => (y.m == null) === (mk.m == null)).pop(); if (x) ote(x); }
      else { const w = mots(ap, np)[0]; if (w) { const tk = prestasDispo().flatMap(p => sansAccent(p.nom).split(/[^a-z0-9]+/).filter(x => x.length > 2 && !VIDES.has(x))), pr = x => tk.some(y => proche(x, y)), dA = A.length ? A[A.length - 1].b : 0;
        const vieux = mots(av, na).filter(x => pr(w.n) ? x.p >= dA && pr(x.n) : !banal(w.n) && !banal(x.n) && !pr(x.n) && !JOURS.includes(x.n) && !MOISN.some(y => x.n.startsWith(y)));
        (pr(w.n) ? vieux : vieux.slice(-2)).reverse().forEach(x => { av = av.slice(0, x.p) + " ".repeat(x.o.length) + av.slice(x.p + x.o.length); }); } }
      l = av + " " + ap; } return l; }).join("\n");
  }
  function prepare(T) {
    T = metier(T);
    const R = (re, f) => { T = T.replace(new RegExp(re, "giu"), f); };
    const NB = "(?:\\d{1,3}|" + NUMW + ")", nb = x => /^\d+$/.test(x) ? +x : enChiffre(x);
    /* ce qui n'est ni un jour ni une heure : téléphone, prix, durée, « tous les lundis » */
    R("(?:\\+33|0)\\s?[1-9](?:[\\s.-]?\\d{2}){4}(?!\\d)", " ");
    R(B + NB + "\\s*(?:minutes?|mn|min|euros?|€|balles)" + "(?![\\p{L}])", " ");
    R(B + "(?:une?\\s+)?(?:petite\\s+)?(?:demi[- ]heure|quart\\s+d['’]heure)" + F + "|" + B + "(?:trois|3)\\s+quarts?\\s+d['’]heure", " ");
    R(B + "(?:pendant|[çc]a\\s+(?:dure|prend|va\\s+durer)|dure(?:ra)?|dur[ée]e(?:\\s+de)?|compte|pr[ée]vois)\\s+(?:[àa]\\s+peu\\s+pr[èe]s\\s+|environ\\s+)?" + NB + "\\s*(?:heures?|h)" + F + "(?:\\s*\\d{2}(?!\\d)|\\s+et\\s+(?:demie?|quart)|\\s+" + NUMW + F + ")?", " ");
    R(B + "tou(?:s|tes)\\s+les\\s+(?:(?:" + NB + ")\\s+)?(?:" + JOURSX + "|semaines?|mois|jours?)s?" + F, " ");
    R(B + "apr[èe]s[- ]demain" + F, "après-demain");
    /* « dans 3 jours », « dans deux semaines lundi », « lundi dans deux semaines », « mardi en huit », « jeudi de la semaine prochaine » */
    const W = x => JOURS.indexOf(sansAccent(x));
    R(B + "dans\\s+(" + NB + ")\\s+jours?" + F, (m, x) => jm(plusJ(j0(), nb(x))));
    R(B + "dans\\s+(" + NB + ")\\s+semaines?[,\\s]+(?:le\\s+)?(" + JOURSX + ")" + F, (m, x, w) => jm(semaine(W(w), nb(x))));
    R(B + "(" + JOURSX + ")\\s+dans\\s+(" + NB + ")\\s+semaines?" + F, (m, w, x) => jm(semaine(W(w), nb(x))));
    R(B + "dans\\s+(" + NB + ")\\s+semaines?" + F, (m, x) => jm(plusJ(j0(), 7 * nb(x))));
    R(B + "(" + JOURSX + ")\\s+en\\s+(huit|8|quinze|15)" + F, (m, w, x) => jm(plusJ(prochain(W(w)), /h|8/i.test(x) ? 7 : 14)));
    R(B + "(" + JOURSX + ")\\s+(?:de\\s+)?(?:la\\s+)?semaine\\s+(?:prochaine|d['’]apr[èe]s|qui\\s+(?:vient|arrive))" + F, (m, w) => jm(semaine(W(w), 1)));
    /* « la semaine prochaine, lundi…, mardi… » : tous les jours nommés ensuite, jusqu'à « cette semaine » */
    const sp = new RegExp(B + "(?:la\\s+)?semaine\\s+(?:prochaine|d['’]apr[èe]s|qui\\s+(?:vient|arrive))[\\s,:.]+(?=(?:le\\s+)?(?:" + JOURSX + ")" + F + ")", "iu").exec(T);
    if (sp) { const c = T.slice(sp.index + sp[0].length), z = c.search(/cette semaine/i), u = z < 0 ? c : c.slice(0, z); T = T.slice(0, sp.index) + u.replace(new RegExp(B + "(" + JOURSX + ")" + F + "(?!\\s+(?:\\d{1,2}(?!\\d)|" + NUMW + F + ")(?!\\s*(?:h|:|/)))", "giu"), (m, w) => jm(semaine(W(w), 1))) + (z < 0 ? "" : c.slice(z)); }
    R("apr[èe]s[- ]midi|apr[èe]m" + F, "aprem");   /* sinon « midi » y est lu comme 12 h */
    /* « midi et demie », « midi quinze », « midi » */
    R(B + "midi" + F + "(?:\\s+et\\s+demie?|\\s+et\\s+quart|\\s+(" + NUMW + "))?", (m, x) => /demi/i.test(m) ? "12h30" : /quart/i.test(m) ? "12h15" : x ? "12h" + String(enChiffre(x)).padStart(2, "0") : "12h");
    /* « onze heures », « 11 heures », « 11 h » + « et demie / et quart / moins le quart / trente » */
    R(B + "(\\d{1,2}|" + NUMW + ")\\s*(?:heures?|h)" + F + "(?:\\s*(\\d{2})(?!\\d|\\s+(?:" + MOISX + "))|\\s+(et\\s+demie?|et\\s+quart|moins\\s+le\\s+quart|moins\\s+(?:" + NUMW + "|\\d{1,2})|" + NUMW + "(?!\\s+(?:" + MOISX + ")|[- ](?:et[- ])?" + NUMW + ")))?",
      (m, h, x1, x2) => { const x = x1 || x2; let H = /^\d+$/.test(h) ? +h : enChiffre(h), M = 0; if (x) { const y = x.toLowerCase();
        if (/demi/.test(y)) M = 30; else if (/quart/.test(y) && /moins/.test(y)) { H -= 1; M = 45; } else if (/quart/.test(y)) M = 15;
        else if (/moins/.test(y)) { const k = y.replace(/moins\s+/, ""); H -= 1; M = 60 - (/^\d+$/.test(k) ? +k : enChiffre(k)); } else M = /^\d+$/.test(y) ? +y : enChiffre(y); }
        if (x2 && !/quart|demi|moins/i.test(x2) && M % 5) return ` ${H % 24}h00 ${x2} `;   /* « 9 h une nouvelle » n'est pas 9 h 01 */
        return ` ${(H + 24) % 24}h${String(M).padStart(2, "0")} `; });
    /* « à 9 Léa », « vers dix heures moins… » : l'heure dite sans « heure » */
    R(B + "([àa]|vers)\\s+(\\d{1,2}|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|dix[- ]sept|dix[- ]huit|dix[- ]neuf)" + F + "(?!\\s*(?:h|:|/|%|\\d|heures?|" + MOISX + "|mains?|doigts?|ongles?|personnes?|jours?|semaines?))", (m, a, x) => { const h = nb(x); return h >= 7 && h <= 21 ? a + " " + h + "h00 " : m; });
    /* « 3 h de l'après-midi », « 8 h du soir », « 9 h du matin » */
    R("(\\d{1,2})h(\\d{2})\\s+(?:de\\s+l['’]\\s*aprem|du\\s+soir|du\\s+mat(?:in)?)" + F, (m, h, x) => (/mat(?:in)?$/i.test(m) || +h >= 12 ? h : +h + 12) + "h" + x + " ");
    /* « quatorze décembre » */
    R(B + "(" + NUMW + ")\\s+(" + MOISX + ")" + F, (m, x, mo) => enChiffre(x) + " " + mo);
    /* « lundi neuf », « le premier décembre », « le neuf » */
    R(B + "(" + JOURSX + "|le)\\s+(" + NUMW + ")" + F, (m, j, x) => j + " " + enChiffre(x));
    /* fautes de la dictée sur les prestations */
    R("(aprem\\s+(?:(?:[àa]|vers)\\s+)?)([1-7])h", (m, a, h) => a + (+h + 12) + "h");
    R(B + "pauses?" + F, "pose"); R(B + "vsp" + F, "semi permanent"); R(B + "semi[- ]?perm" + F, "semi permanent");
    return corrige(T);
  }
  function prochain(w) { const t = j0(); for (let k = 0; k < 7; k++) { const d = plusJ(t, k); if (d.getDay() === w) return d; } }
  function dateDe(num, mois) {   /* le prochain « num (mois) » à partir d'aujourd'hui */
    const t = j0();
    if (mois != null) { let d = new Date(t.getFullYear(), mois, num); if (d < t) d = new Date(t.getFullYear() + 1, mois, num); return d.getDate() === num ? d : null; }
    for (let k = 0; k < 3; k++) { const d = new Date(t.getFullYear(), t.getMonth() + k, num); if (d >= t && d.getDate() === num) return d; }
    return null;
  }
  /* 22/12 (Marie dicte « 14 décembre » le 22) : cette date vient de passer. On garde ce qu'elle a dit et on lui demande, on ne part pas un an plus tard en silence */
  function dateQ(num, mois) {
    const d = dateDe(num, mois), t = j0(); if (!d || mois == null) return d && { d };
    let av = new Date(t.getFullYear(), mois, num); if (av >= t) av = new Date(t.getFullYear() - 1, mois, num);
    if (av.getDate() === num && t - av < 92 * 864e5 && d - t > 240 * 864e5) { const c = [av, dateDe(num, null) || d]; c.passe = true; return { d: av, choix: c }; }
    return { d };
  }
  function jourDe(nom, num, mois) {
    const t = j0(), w = JOURS.indexOf(nom);
    if (/^aujourd/.test(nom)) return { d: t };
    if (nom === "demain") return { d: plusJ(t, 1) };
    if (/^apres/.test(nom)) return { d: plusJ(t, 2) };
    if (num == null) return w >= 0 ? { d: prochain(w), sem: true } : null;
    if (w >= 0 && mois == null) {   /* « lundi 9 » : le prochain 9 qui tombe un lundi (3 mois) */
      for (let k = 0; k < 4; k++) { const d = new Date(t.getFullYear(), t.getMonth() + k, num); if (d >= t && d.getDate() === num && d.getDay() === w) return { d }; } }
    const q = dateQ(num, mois); if (!q) return w >= 0 ? { d: prochain(w) } : null;
    if (q.choix && (w < 0 || q.d.getDay() === w)) return q;
    const d = q.choix ? dateDe(num, mois) : q.d;
    if (w >= 0 && d.getDay() !== w) return { d, choix: [prochain(w), d] };   /* « lundi 9 décembre » alors que c'est un mercredi : on demande */
    return { d };
  }
  const MOISN = ["janv", "fevr", "mars", "avri", "mai", "juin", "juil", "aout", "sept", "octo", "nove", "dece"];
  /* 25/12 : « lundi 4 10 h » : le 4 est le jour, 10 h est l'heure (avant, le 4 était oublié et le rendez-vous partait au lundi suivant).
     Un nombre suivi de « h » ou de deux chiffres sans « h » (« lundi 9 h », « lundi 9 30 ») reste une heure. */
  const RX = new RegExp([
    "(aujourd'?hui|apres[- ]demain|demain|(?:" + JOURS.join("|") + ")(?:\\s+(\\d{1,2})(?:er)?(?!\\d)(?![ \\t]*(?:h|:))(?![ \\t]+\\d(?!\\d?[ \\t]*(?:h|:)))(?:\\s+(janv\\w*|fevr?\\w*|mars|avr\\w*|mai|juin|juil\\w*|aout|sept\\w*|oct\\w*|nov\\w*|dec\\w*)\\.?)?)?)",
    "\\b(\\d{1,2})[/](\\d{1,2})(?:[/]\\d{2,4})?\\b",
    "\\ble\\s+(\\d{1,2})(?:er)?(?:\\s+(janv\\w*|fevr?\\w*|mars|avr\\w*|mai|juin|juil\\w*|aout|sept\\w*|oct\\w*|nov\\w*|dec\\w*))?\\b",
    "\\b(\\d{1,2})\\s*(?:h|:)\\s*(\\d{2})?(?![\\d/])",
    "\\b(\\d{1,2})(?:er)?\\s+(janv\\w*|fevr\\w*|mars|avril|mai|juin|juil\\w*|aout|sept\\w*|octo\\w*|nove\\w*|dece\\w*)\\b"].join("|"), "g");
  const moisDe = s => { if (!s) return null; const i = MOISN.findIndex(x => x.startsWith(s.slice(0, 4))); return i < 0 ? null : i; };
  function marqueurs(n) {
    const L = []; let m; RX.lastIndex = 0;
    while ((m = RX.exec(n))) {
      const a = m.index, b = a + m[0].length;
      if (m[1] && !m[2] && /^\s+prochain\b/.test(n.slice(b)) && JOURS.includes(m[1])) { const d = prochain(JOURS.indexOf(m[1])), e = semaine(d.getDay(), 1); L.push({ a, b, jour: +d === +e ? { d } : { d, choix: [d, e] } }); }   /* « jeudi prochain » dit un mardi : cette semaine ou la suivante ? on demande */
      else if (m[1]) L.push({ a, b, jour: jourDe(m[1].split(/\s+/)[0], m[2] ? +m[2] : null, m[3] ? moisDe(m[3]) : null) });
      else if (m[4]) { const q = +m[5] >= 1 && +m[5] <= 12 ? dateQ(+m[4], +m[5] - 1) : null; if (q) L.push({ a, b, jour: q }); }
      else if (m[6]) { const q = dateQ(+m[6], m[7] ? moisDe(m[7]) : null); if (q) L.push({ a, b, jour: q }); }
      else if (m[8] != null) { const h = +m[8], mi = m[9] ? +m[9] : 0; if (h < 24 && mi < 60) L.push({ a, b, m: h * 60 + mi }); }
      else if (m[10]) { const q = dateQ(+m[10], moisDe(m[11])); if (q) L.push({ a, b, jour: q }); }
    }
    /* « de 14 h à 16 h », « entre 14 h et 16 h » : un seul rendez-vous, à 14 h */
    return L.filter((k, i) => { const p = L[i - 1]; return !(p && k.m != null && p.m != null && k.m > p.m && /^\s*(?:a|et|-|jusqu'? ?a)\s*$/.test(n.slice(p.b, k.a)) && (!/et/.test(n.slice(p.b, k.a)) ||/\b(?:de|entre)\s*$/.test(n.slice(0, p.a)) || /-/.test(n.slice(p.b, k.a)))); });
  }
  const mots = (t, n) => { const r = []; const re = /[a-z][a-z'-]*/g; let x; while ((x = re.exec(n))) { const e = /^[ld]'/.test(x[0]) ? 2 : 0; r.push({ n: x[0].slice(e), o: t.slice(x.index + e, x.index + x[0].length), p: x.index + e }); }; return r; };
  function ecart(a, b) {   /* nombre de lettres à changer pour passer de a à b (on s'arrête à 2) */
    if (Math.abs(a.length - b.length) > 1) return 2; const v = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) { let p = v[0]; v[0] = i; for (let j = 1; j <= b.length; j++) { const t = v[j]; v[j] = Math.min(v[j] + 1, v[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } }
    return v[b.length];
  }
  const proche = (w, t) => w === t || (w.length >= 4 && t.length >= 4 && (w.startsWith(t.slice(0, Math.max(4, t.length - 2))) || t.startsWith(w))) || (w.length >= 5 && t.length >= 5 && ecart(w, t) <= 1);
  const memePrenom = (w, p) => w === p || (p.length >= 4 && w.length >= 4 && ecart(w, p) <= 1);
  /* 22/12 : « Marie » n'est pas « Marine ». Une lettre de différence passe toute seule seulement si ça se prononce pareil (Sara / Sarah, Inès / Inesse) ; sinon on demande */
  const son = x => x.replace(/ph/g, "f").replace(/y/g, "i").replace(/qu|ck|c(?=[aou])/g, "k").replace(/h/g, "").replace(/z/g, "s").replace(/(.)\1+/g, "$1").replace(/(?:e|s|t|x)+$/, "");
  const clientes = () => (S.clientes || []).filter(c => !c.exemple && !String(c.id).startsWith("exemple-"));
  /* 22/12 (Marie : « 14 décembre Léa à 15 h » donnait 15 h sans Léa, le mauvais jour) : on parle dans tous les ordres.
     « lundi 9 h Léa », « Léa lundi à 9 h », « à 9 h Léa le 14 décembre », « Léa à 9 h, Sarah à 10 h » */
  const COUPE = /[\n.;]/, uneLigne = x => !COUPE.test(x), bout = x => x.slice(x.lastIndexOf("\n") + 1);
  const quiDans = (t, n) => { const x = comprend({}, t, n); return !!(x.cli || x.cliChoix || x.neuve); };
  /* « 9 h pose gel Sarah 10 h » quand elle dit le prénom AVANT l'heure : où commence la suivante ? */
  function debutSuivante(n, dejaPresta) {
    if (dejaPresta) return 0;
    const tk = new Set(prestasDispo().flatMap(p => sansAccent(p.nom).split(/[^a-z0-9]+/).filter(x => x.length > 1 && !VIDES.has(x)))), noms = clientes().map(c => sansAccent(c.prenom || "").split(/[\s-]+/)[0]).filter(Boolean);
    let fin = 0, x; const re = /[a-z][a-z'-]*/g;
    while ((x = re.exec(n))) { const w = x[0].replace(/^[ld]'/, ""), pr = [...tk].some(y => proche(w, y)); if (!pr && noms.some(p => memePrenom(w, p))) return x.index; if (pr) fin = x.index + x[0].length; }
    return fin;
  }
  function lis(texte) {
    texte = prepare(texte);
    const n = sansAccent(texte), M = marqueurs(n), R = [], sansJour = [j0(), plusJ(j0(), 1)], mnt = new Date().getHours() * 60 + new Date().getMinutes(); let jour = null;
    let avant = M.length ? bout(texte.slice(0, M[0].a)) : "", avantN = M.length ? bout(n.slice(0, M[0].a)) : "";
    for (let i = 0; i < M.length; i++) {
      const k = M[i], fin = i + 1 < M.length ? M[i + 1].a : texte.length;
      let t = texte.slice(k.b, fin), tn = n.slice(k.b, fin);
      if (k.m == null) { jour = k.jour || jour; avant = bout(avant) + " " + t; avantN = bout(avantN) + " " + tn; continue; }
      const memeLigne = j => uneLigne(n.slice(Math.min(k.a, M[j].a), Math.max(k.a, M[j].a)));
      const suivante = M.findIndex((x, j) => j > i && x.m != null && memeLigne(j)), derriere = M[i + 1] && M[i + 1].m == null && suivante < 0 && memeLigne(i + 1), jourAvant = M.some((x, j) => j < i && x.m == null && memeLigne(j));
      let sien = jour, reste = ["", ""];
      if (derriere && !jourAvant) {   /* le jour dit après l'heure, sur la même phrase : il est à elle */
        const j = M[i + 1], f2 = i + 2 < M.length ? M[i + 2].a : texte.length; sien = jour = j.jour || jour; t += " " + texte.slice(j.b, f2); tn += " " + n.slice(j.b, f2); i++; }
      if (suivante >= 0) {   /* plusieurs rendez-vous d'une traite, le prénom avant l'heure */
        let d = suivante; while (true) { const e = M.findIndex((x, j) => j > d && x.m != null && memeLigne(j)); if (e < 0) break; d = e; }
        const bn = n.slice(M[d].b), z = bn.search(COUPE), av = comprend({}, avant, avantN);
        if (quiDans(avant, avantN) && !quiDans(texte.slice(M[d].b, z < 0 ? undefined : M[d].b + z), z < 0 ? bn : bn.slice(0, z))) { const c = debutSuivante(tn, !!av.presta || av.flou); reste = [t.slice(c), tn.slice(c)]; t = t.slice(0, c); tn = tn.slice(0, c); } }
      /* ce qui suit l'heure jusqu'au retour à la ligne (ou au point) est à elle ; le reste va au suivant */
      let c = tn.search(COUPE);
      if (c >= 0 && !mots(t.slice(0, c), tn.slice(0, c)).length && !quiDans(avant, avantN)) { const c2 = tn.slice(c + 1).search(COUPE); t = t.slice(c + 1); tn = tn.slice(c + 1); c = c2; }   /* « 9 h » tout seul sur sa ligne, le prénom dessous */
      const suite = c >= 0 ? [t.slice(c + 1), tn.slice(c + 1)] : reste;
      if (c >= 0) { t = t.slice(0, c); tn = tn.slice(0, c); }
      /* 22/12 : « mardi 10 h » dit un mardi à 23 h, c'est mardi prochain (« aujourd'hui 10 h » reste aujourd'hui) */
      const passe = sien && sien.sem && +sien.d === +j0() && k.m >= 7 * 60 && k.m < mnt;
      const r = { jour: passe ? plusJ(sien.d, 7) : (sien && sien.d) || j0(), jourChoix: sien ? sien.choix : k.m >= 7 * 60 && k.m < mnt ? sansJour : null, m: k.m };   /* aucun jour dit et l'heure est passée : on demande */
      if (k.m >= 60 && k.m < 7 * 60) r.heureChoix = [k.m, k.m + 12 * 60];   /* « 2 h » : du matin ? sûrement 14 h, mais on demande */
      r.dit = (avant + " " + texte.slice(k.a, k.b) + " " + t).replace(/\s+/g, " ").trim();
      r.ligne = n.slice(0, k.a).split("\n").length;
      R.push(comprend(r, avant + " " + t, avantN + " " + tn));
      avant = suite[0]; avantN = suite[1];
    }
    /* « Léa 9 h remplissage 2 heures » : 2 heures, c'est la durée */
    const seule = (r, i) => i > 0 && r.ligne === R[i - 1].ligne && r.m >= 60 && r.m <= 4 * 60 && !r.cli && !r.neuve && !r.cliChoix && !r.presta && !r.flou && !r.deux && (R[i - 1].cli || R[i - 1].neuve || R[i - 1].cliChoix);
    /* la même cliente, le même jour, à la même heure, dite 2 fois : une seule */
    return sansHeure(texte, n, M, R.filter((r, i) => !seule(r, i)).filter((r, i, R) => !R.slice(0, i).some(x => +x.jour === +r.jour && x.m === r.m && x.cli && x.cli === r.cli)));
  }
  /* 23/12 (Marie dit « Mathilde, 15 octobre, pour une pose de gainage » : rien ne s'affichait) : un jour et une cliente sans heure = un rendez-vous, on demande l'heure.
     Pas quand la ligne d'après commence par une heure (« Mardi Léa » puis « 10 h … » : c'est la suite). */
  function sansHeure(texte, n, M, R) {
    let p = 0; const L = n.split("\n").map((x, i) => { const a = p; p += x.length + 1; return { a, b: a + x.length, ligne: i + 1, x }; });
    L.forEach((l, i) => { const K = M.filter(k => k.a >= l.a && k.a < l.b), j = K.find(k => k.m == null && k.jour); if (!j || K.some(k => k.m != null)) return;
      const s = L.slice(i + 1).find(y => y.x.trim()), h = s && M.find(k => k.a >= s.a && k.a < s.b); if (h && h.m != null && !n.slice(s.a, h.a).replace(/[^a-z0-9]/g, "")) return;
      let t = texte.slice(l.a, l.b); K.forEach(k => { t = t.slice(0, k.a - l.a) + " ".repeat(k.b - k.a) + t.slice(k.b - l.a); });
      const r = comprend({ jour: j.jour.d, jourChoix: j.jour.choix || null, m: null, ligne: l.ligne, dit: texte.slice(l.a, l.b).replace(/\s+/g, " ").trim() }, t, sansAccent(t));
      if (r.cli || r.cliChoix || r.neuve) { const q = R.findIndex(x => x.ligne > l.ligne); q < 0 ? R.push(r) : R.splice(q, 0, r); } });
    return R;
  }
  function comprend(r, t, tn) {
    const W = mots(t, tn), P = prestasDispo(), pris = new Set();
    let best = null, bs = 0, egal = false;
    P.forEach(p => { const tk = [...new Set(sansAccent(p.nom).split(/[^a-z0-9]+/).filter(x => x.length > 1 && !VIDES.has(x)))]; if (!tk.length) return;
      const hit = tk.filter(x => W.some(w => proche(w.n, x))).length, s = hit + hit / tk.length;
      if (hit && s > bs + 1e-9) { bs = s; best = { p, tk }; egal = false; } else if (hit && Math.abs(s - bs) < 1e-9) egal = true; });
    if (best) W.forEach((w, i) => { if (best.tk.some(x => proche(w.n, x))) pris.add(i); });
    /* « pose gel » tout court : première pose ou remplissage ? On ne devine pas, on lui demande */
    r.presta = best && !egal ? best.p : null; r.flou = !!(best && egal);
    if (r.presta) { const large = /^(?:pose|gel|mains?|pieds?|ongles?|art)$/, dits = W.map((w, i) => i).filter(i => !pris.has(i) && !large.test(W[i].n)), p2 = P.filter(p => p !== best.p && sansAccent(p.nom).split(/[^a-z0-9]+/).some(x => x.length > 3 && !VIDES.has(x) && dits.some(i => W[i].n === x)));
      if (p2.length) { r.deux = [best.p].concat(p2); r.presta = null; dits.forEach(i => { if (p2.some(p => sansAccent(p.nom).split(/[^a-z0-9]+/).includes(W[i].n))) pris.add(i); }); } }
    const reste = W.filter((w, i) => !pris.has(i) && !VIDES.has(w.n) && !JAMAIS_NOM.has(w.n) && w.n.length > 1);
    /* sa cliente : le prénom (une lettre de différence permise dès 4 lettres), le nom en plus départage */
    let top = [], ts = 0, surs = new Set();
    clientes().forEach(c => { const pn = sansAccent(c.prenom || "").split(/[\s-]+/)[0], nn = sansAccent(c.nom || ""); let s = 0;
      if (pn && reste.some(w => w.n === pn)) { s += 3; surs.add(c); } else if (pn && reste.some(w => memePrenom(w.n, pn))) { s += 2; if (reste.some(w => memePrenom(w.n, pn) && son(w.n) === son(pn))) surs.add(c); }
      if (s && nn && reste.some(w => w.n === nn || memePrenom(w.n, nn))) { s += 3; surs.add(c); }
      if (s > ts) { ts = s; top = [c]; } else if (s && s === ts) top.push(c); });
    /* un nouveau prénom : le téléphone met une majuscule aux prénoms ; sinon, le 1er mot qui n'est pas un mot de tous les jours */
    const libres = reste.filter(w => !banal(w.n)), maj = libres.filter(w => /^\p{Lu}\p{Ll}/u.test(w.o)), Q = maj.length ? maj : libres, G = [];
    Q.forEach(w => { const g = G[G.length - 1], z = g && g[g.length - 1]; if (z && z.n === w.n) return; if (z && g.length < 2 && !t.slice(z.p + z.o.length, w.p).trim()) g.push(w); else G.push([w]); });
    const bel = g => g.map(w => /^\p{Lu}+$/u.test(w.o) && w.o.length > 2 ? w.o.charAt(0) + w.o.slice(1).toLowerCase() : w.o.charAt(0).toUpperCase() + w.o.slice(1)).join(" ");
    const nm = bel(G[0] || []);
    if (top.length === 1 && surs.has(top[0]) && maj.length) {
      const c = top[0], pn = sansAccent(c.prenom || "").split(/[\s-]+/)[0], nn = sansAccent(c.nom || ""), elle = w => memePrenom(w.n, pn) || (nn && memePrenom(w.n, nn)) || sansAccent((c.prenom || "") + " " + (c.nom || "")).split(/[\s-]+/).includes(w.n), ou = reste.find(w => memePrenom(w.n, pn));
      const autre = G.find(g => g.some(w => !elle(w)));
      if (autre && ou && /^\p{Ll}/u.test(ou.o)) { r.neuve = bel(autre); return r; }   /* « Léa veut du rose » : pas la cliente Rose */
      if (autre) { r.cliChoix = top; r.entendu = bel(autre); return r; }   /* « Emma Dupont » alors qu'elle a Emma Petit, « Léa et Emma » : laquelle ? */
    }
    if (top.length === 1 && surs.has(top[0])) r.cli = top[0];
    else if (top.length && nm && !top.some(c => surs.has(c))) { r.cliChoix = top; r.entendu = nm; }   /* ressemble à une cliente, sans être sûre */
    else if (top.length > 1) r.cliChoix = top;   /* 2 Inès : laquelle ? */
    else r.neuve = nm || null;
    return r;
  }
  /* ce qui reste à régler sur une ligne (dans l'ordre où on le demande) */
  const doute = r => r.jourChoix ? "jour" : r.heureChoix ? "heure" : r.m == null ? "sansh" : r.cliChoix ? "cli" : (!r.cli && !r.neuve) ? "nom" : !r.presta ? "presta" : null;
  window.__lisRdv = lis;   /* pour les essais */

  /* ---------- l'écran ---------- */
  let D = null;
  const hx = m => m == null ? "…" : Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0");
  const nomJour = d => JOURS[d.getDay()] + " " + d.getDate() + " " + MOISA[d.getMonth()];
  const EX = () => { const c = clientes(), p = prestasDispo(), nm = i => c[i] ? (c[i].prenom || "") : ["Inès", "Sarah", "Camille", "Léa"][i], pr = i => p[i] ? p[i].nom.split(/[-–]/).pop().trim().toLowerCase() : "pose gel";
    return `Lundi\n9h ${nm(0)} ${pr(0)}\n11h30 ${nm(1)} ${pr(1)}\n14h ${nm(2)} ${pr(2)}\n\nMardi\n10h ${nm(3)} ${pr(3)}\n15h Jessica ${pr(1)}`; };

  function ecran() {
    const z = document.createElement("div"); z.className = "dc";
    z.innerHTML = `<div class="dc-h"><button data-dc="retour" hidden>Modifier</button><button data-dc="x">Fermer</button></div>
      <div class="dc-t"><h2>Tes rendez-vous</h2><p id="dc-p"></p></div>
      <div class="dc-c" id="dc-c"></div>
      <div class="dc-b"><button class="btn" data-dc="ok" id="dc-ok" disabled>Écris ou dicte tes rendez-vous</button></div>`;
    E.appendChild(z); return z;
  }
  /* on quitte l'écran « elle parle » : le haut et le bas d'avant */
  function normal() { D.z.classList.remove("dv"); D.z.querySelector(".dc-t h2").textContent = "Tes rendez-vous"; const b = D.z.querySelector(".dc-b"); if (b.querySelector("#dv-o")) b.innerHTML = `<button class="btn" data-dc="ok" id="dc-ok" disabled>Écris ou dicte tes rendez-vous</button>`; }
  function saisie() {
    D.etape = 1; normal(); D.z.querySelector("#dc-ok").dataset.dc = "ok"; D.z.querySelector('[data-dc="retour"]').hidden = true; D.z.querySelector("#dc-p").textContent = D.garde.length ? (D.garde.length > 1 ? `Tes ${D.garde.length} rendez-vous sont gardés. Écris les autres ici.` : "Ton rendez-vous est gardé. Écris les autres ici.") : D.colle ? "Depuis tes notes, un message ou ton ancien agenda." : VOIX ? "Un par ligne : « Lundi 9 h, Inès, pose gel »" : "Dis-les comme tu les lis : « Lundi 9 h, Inès, pose gel ». Tu peux aussi coller un texte.";
    D.z.querySelector("#dc-c").innerHTML = `<div class="dc-zone"><textarea id="dc-txt" placeholder="${esc("Lundi\n9h Inès pose gel\n11h30 Sarah remplissage\nMardi 14h Camille french")}" autocapitalize="sentences" spellcheck="false"></textarea>
</div>
      ${D.colle && navigator.clipboard && navigator.clipboard.readText ? '<button class="dc-ex dc-colle" data-dc="presse">Coller</button>' : ""}
      ${D.colle || VOIX ? "" : `<div class="dc-micz"><button class="dc-mic" id="dc-mic" data-dc="mic" aria-label="Parler">${MIC}</button><span class="dc-mic-l" id="dc-mic-l">Touche, puis le micro de ton clavier</span></div>`}
      ${window.SB_DEMO || /salon-essai/.test(location.search) ? '<button class="dc-ex" data-dc="ex">Voir avec un exemple</button>' : ""}`;
    const ta = D.z.querySelector("#dc-txt"); ta.value = D.texte || ""; compte(); if (D.colle) D.z.querySelector(".dc-t h2").textContent = "Coller un texte";
  }
  const VIDEB = () => D.colle ? "Colle ton texte ici" : VOIX ? "Écris tes rendez-vous" : "Écris ou dicte tes rendez-vous";
  function compte() {
    const t = D.z.querySelector("#dc-txt"); D.texte = t ? t.value : D.texte; D.liste = D.garde.concat(lis(D.texte || ""));
    const b = D.z.querySelector("#dc-ok"), n = D.liste.length;
    b.disabled = !n; b.textContent = n ? `Voir ${n > 1 ? "les " + n + " rendez-vous" : "le rendez-vous"}` : VIDEB();
  }
  function verif() {
    D.etape = 2; normal(); const rt = D.z.querySelector('[data-dc="retour"]'); rt.hidden = false; rt.textContent = D.voix ? "Reprendre" : "Modifier";
    /* déjà dans son planning (même cliente, même jour, même heure) : on ne l'ajoute pas 2 fois */
    D.liste.forEach(r => { const deb = new Date(r.jour); deb.setHours(0, r.m, 0, 0);
      r.deja = !!(r.cli && r.m != null && (S.tous || []).some(x => x.cliente_id === r.cli.id && x.statut !== "annule" && +new Date(x.debut) === +deb)); });
    const L = D.liste.filter(r => !r.retire && !r.deja), aRegler = L.filter(doute).length, neuves = L.filter(r => !r.cli && r.neuve).length;
    D.z.querySelector("#dc-p").textContent = "Une erreur ? Touche le rendez-vous pour le corriger.";
    const parJour = {}; D.liste.filter(r => !r.retire).sort((a, b) => a.jour - b.jour || a.m - b.m).forEach(r => { const k = +r.jour; (parJour[k] = parJour[k] || []).push(r); });
    D.z.querySelector("#dc-c").innerHTML = Object.keys(parJour).map(k => `<div class="dc-j">${nomJour(new Date(+k))}</div><div class="dc-l">${parJour[k].map(r => ligne(r)).join("")}</div>`).join("")
      + (neuves ? `<p class="dc-note">${neuves > 1 ? neuves + " nouvelles clientes seront créées" : "1 nouvelle cliente sera créée"}. Ajoute leur portable dans leur fiche pour le SMS de rappel.</p>` : `<p class="dc-note">La veille, le SMS de rappel part tout seul.</p>`);
    const b = D.z.querySelector("#dc-ok"), n = L.length;
    b.disabled = !n; b.dataset.dc = aRegler ? "verifie" : "ok"; b.textContent = !n ? "Aucun rendez-vous" : aRegler ? (aRegler > 1 ? `Vérifier les ${aRegler} en orange` : "Vérifier celui en orange") : `Ajouter ${n > 1 ? "les " + n + " rendez-vous" : "le rendez-vous"}`;
  }
  function ligne(r) {
    const i = D.liste.indexOf(r), dt = doute(r), court = d => JOURS[d.getDay()] + " " + d.getDate();
    const qui = r.cli ? nomCli(r.cli) : r.cliChoix ? r.entendu || r.cliChoix[0].prenom || "" : (r.neuve || "Qui ?");
    const sous = dt === "jour" && r.jourChoix.passe ? "C’est déjà passé. Quel jour ?" : dt === "jour" ? `${court(r.jourChoix[0])} ou ${court(r.jourChoix[1])} ?` : dt === "heure" ? `${hx(r.heureChoix[0])} ou ${hx(r.heureChoix[1])} ?`
      : dt === "sansh" ? "À quelle heure ?" : dt === "cli" && r.entendu ? `C’est ${esc(nomCli(r.cliChoix[0]))} ?` : dt === "cli" ? `Laquelle ? Tu as ${r.cliChoix.length} ${esc(r.cliChoix[0].prenom || "")}` : dt === "nom" ? "Qui ?" : dt === "presta" ? (r.deux ? "Tu en as dit 2 : laquelle ?" : "Quelle prestation ?") : esc(r.presta.nom);
    const ch = (attr, l, on) => `<div class="dc-ch">${l.map((x, k) => `<button data-${attr}="${k}" class="${on && on(x) ? "on" : ""}">${esc(x.t)}</button>`).join("")}</div>`;
    let x = "";
    if (D.ouvert === i) {
      if (r.jourChoix) x += `<div class="lab2">${r.jourChoix.passe ? `Le ${r.jourChoix[0].getDate()} ${MOISA[r.jourChoix[0].getMonth()]} est déjà passé. Quel jour ?` : "Quel jour ?"}</div>` + ch("dc-j", r.jourChoix.map((d, i) => ({ t: nomJour(d) + (r.jourChoix.passe && !i ? ", c’est bien ça" : "") })));
      if (r.heureChoix) x += `<div class="lab2">Quelle heure ?</div>` + ch("dc-h", r.heureChoix.map(m => ({ t: hx(m) })));
      if (dt === "sansh") x += `<div class="lab2">À quelle heure ?</div>` + ch("dc-hh", heuresLibres(r).map(m => ({ t: hx(m) })));
      if (r.cliChoix) x += `<div class="lab2">Laquelle ?</div>` + ch("dc-c", r.cliChoix.map(c => ({ t: nomCli(c) })).concat(r.entendu ? [{ t: "Nouvelle : " + r.entendu }] : []));
      /* 22/12 (Marie : « imagine t'as écorché un prénom ») : tout se corrige, même quand l'appli était sûre d'elle */
      if (r.dit) x = `<p class="dv-ent">Tu as dit « ${esc(r.dit)} »</p>` + x;
      /* la question en orange d'abord, avec seulement ce qui ressemble à ce qu'elle a dit (« pose gel » : première pose ou remplissage) */
      const mots = sansAccent(r.dit || "").split(/[^a-z]+/).filter(w => w.length > 3), toutes = prestasDispo(), pres = toutes.filter(p => sansAccent(p.nom).split(/[^a-z]+/).some(w => mots.includes(w)));
      const court = dt === "presta" && pres.length && pres.length < toutes.length && !D.toutes;
      const xp = `<div class="lab2">${dt === "presta" ? (r.deux ? "Tu en as dit 2 : laquelle ?" : "Quelle prestation ?") : "Prestation"}</div>` + ch("dc-p", (court ? pres : toutes).map(p => ({ t: p.nom, p })), y => y.p === r.presta) + (court ? '<button class="dv-aut" data-dc="toutes">Une autre prestation</button>' : "");
      if (dt === "presta") x += xp;
      if (!r.cliChoix) x += `<div class="lab2">Cliente</div><input class="champ" id="dc-nom" value="${esc(r.cli ? nomCli(r.cli) : r.neuve || "")}" placeholder="Prénom et nom" autocapitalize="words" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" style="margin:0"><div class="dc-ch dv-prop" id="dv-prop">${propose(r, "")}</div>`;
      if (!r.jourChoix && !r.heureChoix && r.m != null) x += `<div class="dv-pas"><span>Jour</span><button data-dc-dj="-1" aria-label="Un jour avant">−</button><b>${nomJour(r.jour)}</b><button data-dc-dj="1" aria-label="Un jour après">+</button></div><div class="dv-pas"><span>Heure</span><button data-dc-dh="-15" aria-label="Un quart d’heure avant">−</button><b>${hx(r.m)}</b><button data-dc-dh="15" aria-label="Un quart d’heure après">+</button></div>`;
      if (dt !== "presta") x += xp;
      x += `<div class="dv-bas"><button class="dc-suppr" data-dc="suppr">Retirer</button>${dt ? "" : '<button class="dv-bon" data-dc="bon">C’est bon</button>'}</div>`;
    }
    if (r.deja) return `<div class="dc-r" style="opacity:.5;cursor:default"><span class="h">${hx(r.m)}</span><span class="q"><b>${esc(qui)}</b><span>${r.presta ? esc(r.presta.nom) : ""}</span></span><span class="tag">Déjà là</span></div>`;
    return `<button class="dc-r" data-dc-r="${i}"><span class="h">${hx(r.m)}</span><span class="q"><b>${esc(qui)}</b><span class="${dt ? "manque" : ""}">${sous}</span></span>${dt ? '<i class="pt"></i>' : !r.cli ? '<span class="tag">Nouvelle</span>' : ""}</button>`
      + (x ? `<div class="dc-x">${x}</div>` : "");
  }
  /* les heures encore libres ce jour-là, de 8 h à 20 h */
  const heuresLibres = r => Array.from({ length: 25 }, (_, i) => 480 + i * 30).filter(m => { const d = new Date(r.jour); d.setHours(0, m, 0, 0); return !(S.tous || []).some(x => x.statut !== "annule" && !x.exemple && +new Date(x.debut) <= +d && +new Date(x.fin) > +d) && !D.liste.some(x => x !== r && !x.retire && +x.jour === +r.jour && x.m === m); });
  /* pendant qu'elle corrige le nom : ses clientes qui ressemblent, ou une nouvelle */
  function propose(r, tape) {
    const f = sansAccent((tape || "").trim()); if (!f && r.cli) return "";   /* sûre d’elle : rien à proposer tant qu’elle ne tape pas */
    const base = f || sansAccent(r.cli ? r.cli.prenom || "" : (r.neuve || "").split(" ")[0]); if (!base) return "";
    const L = clientes().map(c => { const n = sansAccent(nomCli(c)), p = n.split(/[\s-]+/)[0]; return { c, s: n.startsWith(base) ? 0 : n.split(/[\s-]+/).some(w => w.startsWith(base)) ? 1 : !f || f.length > 2 ? 2 + ecartL(p, base.split(/\s+/)[0]) : 9 }; }).filter(x => x.s <= 4 && x.c !== r.cli).sort((a, b) => a.s - b.s).slice(0, 4);
    return L.map(x => `<button data-dc-cp="${esc(x.c.id)}">${esc(nomCli(x.c))}</button>`).join("") + (f && !clientes().some(c => sansAccent(nomCli(c)) === f) ? `<button data-dc="nom">Nouvelle : ${esc(tape.trim().replace(/(^|[\s-])\p{L}/gu, s => s.toUpperCase()))}</button>` : "");
  }
  function ecartL(a, b) { if (Math.abs(a.length - b.length) > 2) return 9; const v = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { let p = v[0]; v[0] = i; for (let j = 1; j <= b.length; j++) { const t = v[j]; v[j] = Math.min(v[j] + 1, v[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return v[b.length] * (b.length > 3 ? 1 : 2); }
  function verifie() {   /* « Vérifier les 3 en orange » : l'un après l'autre */
    const i = D.liste.map((r, i) => ({ r, i })).filter(x => !x.r.retire && !x.r.deja && doute(x.r)).sort((a, b) => a.r.jour - b.r.jour || a.r.m - b.r.m)[0];
    D.ouvert = i ? i.i : null; D.suit = !!i; D.toutes = false; verif(); const o = D.z.querySelector(".dc-x"); if (o) { const c = D.z.querySelector("#dc-c"), a = o.previousElementSibling.getBoundingClientRect().top - c.getBoundingClientRect().top; c.scrollBy({ top: a - 12, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); }
  }
  async function ajoute() {
    const L = D.liste.filter(r => !r.retire && !r.deja), b = D.z.querySelector("#dc-ok"); b.disabled = true; b.textContent = "Un instant…";
    try {
      const neuves = {};
      for (const r of L) if (!r.cli) { const k = (r.neuve || "Cliente").trim(); if (!neuves[k]) { const w = k.split(/\s+/);
        const { data, error } = await sb.from("clientes").insert({ prenom: w[0], nom: w.slice(1).join(" ") || null }).select().single(); if (error) throw error; S.clientes.push(data); neuves[k] = data; } r.cli = neuves[k]; }
      /* 16/12 : le temps en plus de la cliente s'arrête à la suivante (temps-plus.js, plusQuiTient) : les rendez-vous déjà là + ceux dictés juste avant */
      const deja = ((S.tous || []).concat(S.rdv || [])).slice(), lignes = [];
      L.forEach(r => { const deb = new Date(r.jour); deb.setHours(0, r.m, 0, 0); const f0 = new Date(+deb + (r.presta.duree || r.presta.duree_min || 60) * 60000);
        const tpV = window.plusCliente ? plusCliente(r.cli) || 0 : 0, tp = tpV && window.plusQuiTient ? plusQuiTient(f0, tpV, deja.concat(L.filter(x => x !== r).map(x => { const d = new Date(x.jour); d.setHours(0, x.m, 0, 0); return { debut: d, fin: new Date(+d + 60000), statut: "prevu", cliente_id: 1 }; }))) : tpV, fin = new Date(+f0 + tp * 60000);
        lignes.push({ cliente_id: r.cli.id, prestation_id: r.presta.id || null, titre: r.presta.nom || null, debut: deb.toISOString(), fin: fin.toISOString(), prix: prixSuite(r.presta.nom, r.presta.prix ?? null, deb) }); });
      const { error } = await sb.from("rendez_vous").insert(lignes); if (error) throw error;
      D.fait = L.length; D.z.querySelector(".dc-b").style.opacity = 0; D.z.querySelector('[data-dc="retour"]').hidden = true;
      D.z.querySelector(".dc-t").innerHTML = ""; D.z.querySelector("#dc-c").innerHTML = `<div class="dc-fait"><i><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><h3>${L.length} rendez-vous ajoutés</h3><p>Ils sont dans ton planning.<br>La veille, tes clientes reçoivent leur SMS.</p></div>`;
      chargeVisites(); setTimeout(ferme, 1700);
    } catch (e) { console.error(e); b.disabled = false; b.textContent = "Réessayer"; dit("Oups, ça n’a pas marché. Réessaie."); }
  }
  function ferme() { if (ecoute) { const x = ecoute; ecoute = null; try { x.abort ? x.abort() : x.stop(); } catch (e) {} } if (!D) return; const z = D.z; z.classList.remove("on"); { const a = document.activeElement; if (a && z.contains(a) && a.blur) a.blur(); }   /* 24/12 (Marie) : le clavier descend avec la fenêtre, pas après */
    setTimeout(() => { z.remove(); relitDerriere(); }, 420); D = null; }
  window.ouvreDicte = function (o) {
    if (D && D.z.isConnected) return; E.scrollTop = 0;
    D = { z: ecran(), texte: "", liste: [], lignes: [], garde: [], voix: VOIX }; if (o && o.texte) { D.voix = false; D.colle = true; } D.voix ? voix() : saisie();
    requestAnimationFrame(() => requestAnimationFrame(() => D.z.classList.add("on")));
  };
  let tmr;
  E.addEventListener("input", e => { if (D && e.target.id === "dc-nom" && D.liste[D.ouvert]) { D.z.querySelector("#dv-prop").innerHTML = propose(D.liste[D.ouvert], e.target.value); return; }
    if (D && e.target.id === "dc-txt") { clearTimeout(tmr); tmr = setTimeout(compte, 150); } });
  /* le clavier arrive : le prénom remonte en haut, ses propositions restent visibles dessous */
  const nomEnHaut = i => { const c = D && D.z.querySelector("#dc-c"); if (!c || !i.isConnected) return; c.style.paddingBottom = "70vh"; c.scrollTop += i.getBoundingClientRect().top - c.getBoundingClientRect().top - 34; };
  E.addEventListener("focusin", e => { if (!D || e.target.id !== "dc-nom") return; const i = e.target; nomEnHaut(i); setTimeout(() => { if (document.activeElement === i) nomEnHaut(i); }, 350); });
  /* 25/12 (suite de la photo de Marie) : le prénom remontait APRÈS avoir reçu le trait bleu, qui restait dessiné en bas. Il remonte d'abord, le trait se pose ensuite, dans le même toucher. */
  document.addEventListener("mousedown", e => { if (D && !e.button && e.target.id === "dc-nom" && e.target !== document.activeElement) e.preventDefault(); }, true);
  E.addEventListener("click", e => { const i = e.target; if (!D || i.id !== "dc-nom" || i === document.activeElement) return; nomEnHaut(i); i.focus({ preventScroll: true }); const n = i.value.length; try { i.setSelectionRange(n, n); } catch (x) {} });
  E.addEventListener("focusout", e => { if (D && e.target.id === "dc-nom") setTimeout(() => { const c = D && D.z && D.z.querySelector("#dc-c"); if (c && document.activeElement.id !== "dc-nom") c.style.paddingBottom = ""; }, 250); });
  E.addEventListener("keydown", e => { if (D && e.key === "Enter" && e.target.id === "dc-nom") { e.preventDefault(); const b = D.z.querySelector('#dv-prop [data-dc="nom"]') || D.z.querySelector("#dv-prop button"); if (e.target.value.trim() && b) b.click(); } });
  E.addEventListener("click", e => {
    if (!D || !D.z.contains(e.target)) return;
    const t = e.target.closest("button"); if (!t) return; e.stopPropagation();
    const k = t.dataset.dc;
    if (k === "mic") return parle();
    if (k === "fini") { if (!D.liste.length) return ecoute ? undefined : parle(); voixStop(); D.ouvert = null; return verif(); }
    if (k === "coller") { voixStop(); D.voix = false; D.colle = true; return saisie(); }
    if (k === "presse") { navigator.clipboard.readText().then(x => { const ta = D && D.z.querySelector("#dc-txt"); if (!ta || !x.trim()) return ta && dit("Rien à coller. Copie d’abord ton texte."); ta.value = (ta.value.trim() ? ta.value.trim() + "\n" : "") + x.trim(); compte(); }).catch(() => { const ta = D && D.z.querySelector("#dc-txt"); if (ta) ta.focus(); }); return; }   /* l'iPhone demande « Coller » : si elle refuse, le clavier s'ouvre */
    if (D.etape === 0 && k === "retour" && !D.liste.length && window.rdvLignes) { ferme(); return window.rdvLignes(); }   /* rien de dit : elle les écrit, une ligne chacun */
    if (D.etape === 0 && k === "retour") { voixStop(); D.voix = false; return saisie(); }   /* « Écrire » : le texte déjà dit est gardé */
    if (k === "retour" && D.voix) { D.garde = D.liste.filter(r => !r.retire); D.texte = ""; D.derniere = ""; voix(); return parle(); }
    if (ecoute && k) { ecoute.stop(); }
    if (k === "x") return ferme();
    if (k === "retour") return saisie();
    if (k === "ex") { D.texte = EX(); saisie(); return; }
    if (k === "ok") { if (D.etape === 1) { compte(); D.ouvert = null; return verif(); } return ajoute(); }
    if (k === "toutes") { D.toutes = true; return verif(); }
    if (k === "verifie") return verifie();
    if (k === "bon") { D.ouvert = null; return verif(); }
    if (k === "suppr") { D.liste[D.ouvert].retire = true; D.ouvert = null; return D.suit ? verifie() : verif(); }
    if (t.dataset.dcR != null) { const i = +t.dataset.dcR; D.ouvert = D.ouvert === i ? null : i; D.suit = false; D.toutes = false; return verif(); }
    const r = D.ouvert != null ? D.liste[D.ouvert] : null; if (!r) return;
    const suite = () => { if (doute(r)) return verif(); if (D.suit) return verifie(); D.ouvert = null; verif(); };
    if (t.dataset.dcCp != null) { r.cli = clientes().find(c => String(c.id) === t.dataset.dcCp) || r.cli; r.neuve = null; r.cliChoix = null; return doute(r) ? verif() : suite(); }
    if (t.dataset.dcDj) { const d = plusJ(r.jour, +t.dataset.dcDj); if (d >= j0() || d > r.jour) r.jour = d; return verif(); }
    if (t.dataset.dcDh) { r.m = Math.max(6 * 60, Math.min(22 * 60, r.m + +t.dataset.dcDh)); return verif(); }
    if (t.dataset.dcJ != null) { const c = r.jourChoix, d = c[+t.dataset.dcJ]; D.liste.forEach(x => { if (x.jourChoix === c) { x.jour = d; x.jourChoix = null; } }); return suite(); }   /* le jour vaut pour toute la journée dictée */
    if (t.dataset.dcH != null) { r.m = r.heureChoix[+t.dataset.dcH]; r.heureChoix = null; return suite(); }
    if (t.dataset.dcHh != null) { r.m = heuresLibres(r)[+t.dataset.dcHh]; return suite(); }
    if (t.dataset.dcC != null) { r.cli = r.cliChoix[+t.dataset.dcC]; if (!r.cli) r.neuve = r.entendu; r.cliChoix = null; return suite(); }
    if (k === "nom") { const v = (D.z.querySelector("#dc-nom").value || "").trim(); if (!v) return; const deja = clientes().find(c => sansAccent(nomCli(c)) === sansAccent(v)); r.cli = deja || undefined; r.neuve = deja ? null : v.replace(/(^|[\s-])\p{L}/gu, s => s.toUpperCase()); return suite(); }
    if (t.dataset.dcP != null) { r.presta = prestasDispo()[+t.dataset.dcP]; return suite(); }
  }, true);
  /* ---------- 03/12 soir (Marie : « la première fois, qu'elle puisse parler et ajouter directement tout son planning en parlant ») ----------
     Le gros micro : il écoute tout de suite (reconnaissance vocale de Safari, gratuite, en français).
     Si le téléphone ne la propose pas : on ouvre le clavier, elle touche le micro du clavier. */
  /* page en http (lien Wi-Fi d'essai) : Safari refuse le micro → on passe directement par le micro du clavier */
  /* 22/12 : dans l'appli iPhone, webkitSpeechRecognition existe mais n'écoute JAMAIS (réservé à Safari) : il faut l'outil « Dictee » de l'appli
     (SFSpeechRecognizer d'Apple). Tant qu'il n'y est pas : le micro du clavier, comme avant. */
  const CAP = window.Capacitor, NATIF = !!(CAP && CAP.isNativePlatform && CAP.isNativePlatform()), OUTIL = NATIF && CAP.Plugins && CAP.isPluginAvailable && CAP.isPluginAvailable("Dictee") ? CAP.Plugins.Dictee : null;
  const Reco = !NATIF && window.isSecureContext && (window.SpeechRecognition || window.webkitSpeechRecognition);
  const VOIX = !!(OUTIL || Reco);
  let ecoute = null, base = "";
  function micro(on) {
    const b = D && D.z.querySelector("#dc-mic"), l = D && D.z.querySelector("#dc-mic-l"); if (!b) return;
    b.classList.toggle("on", on); l.textContent = on ? "Je t’écoute… touche pour arrêter" : (VOIX ? "Touche pour parler" : "Touche, puis le micro de ton clavier");
  }
  /* ---------- 22/12 (Marie : « faut qu'elle appuie sur son truc iPhone, je trouve ça nul […] un truc un peu comme toi, là », « le plus chiant pour elle,
     ça va être de noter leurs rendez-vous de A à Z ») : ELLE PARLE, ET LES RENDEZ-VOUS SE RANGENT SOUS SES YEUX ----------
     - ce qu'elle dit s'écrit en grand ; chaque rendez-vous compris tombe dans son jour, sans rien toucher ;
     - une pause ne coupe pas un rendez-vous (« lundi 9 h » … « Inès, pose gel ») ; elle peut réfléchir, on écoute toujours (Apple coupe au bout d'une minute : on relance) ;
     - « efface » enlève le dernier ; « J'ai fini » = la liste à vérifier d'avant (orange = on lui demande), rien n'est ajouté sans elle. */
  /* la ligne d'avant est-elle finie ? Elle a son heure et sa cliente, et sa prestation, OU la phrase qui suit a sa propre heure (« pose gel » pas encore claire) */
  const heureDans = t => marqueurs(sansAccent(prepare(t))).some(k => k.m != null);
  const complet = (l, p) => { const x = lis(l), d = x[x.length - 1]; return !!(d && d.m != null && (d.cli || d.neuve || d.cliChoix) && (d.presta || heureDans(p))); };
  /* elle passe à autre chose sans redire d'heure : « mardi… » quand la ligne a déjà son jour, ou une autre de ses clientes */
  function autre(l, p) {
    const x = lis(l), d = x[x.length - 1]; if (!d || !(d.cli || d.neuve || d.cliChoix)) return false;
    if (d.m == null) { const pq = prepare(p), nq = sansAccent(pq); if (marqueurs(nq).length && quiDans(pq, nq)) return true; }   /* la précédente n'a pas d'heure, celle-ci a son jour ou son heure ET son prénom */
    const n = sansAccent(prepare(p)), m = marqueurs(n)[0], jourDit = D.lignes.some(y => marqueurs(sansAccent(prepare(y))).some(k => k.jour));
    if (m && m.jour && jourDit && !n.slice(0, m.a).trim()) return true;
    const pp = metier(p), q = comprend({}, pp, sansAccent(pp)); return !!(d.cli && q.cli && q.cli !== d.cli);
  }
  const seCorrige = p => /^(?:(?:euh|enfin|attends?|ah|mais|oh)[\s,]+)*(?:non|pardon|plutot|je me (?:suis )?tromp\w*)\b/.test(sansAccent(p));   /* « … » une pause, puis « non, 10 h » : c'est la ligne d'avant qui change */
  const suivre = (l, p) => !seCorrige(p) && (complet(l, p) || autre(l, p));
  function range(phrase) {   /* une phrase finie : la suite de la même ligne, ou une nouvelle */
    phrase.split(/\b(?:efface|supprime|annule)\w*(?:[- ](?:le|la|ça|le dernier|la dernière))?\b/i).forEach((p, k) => {
      if (k) { if (D.lignes.length) D.lignes.pop(); else D.garde.pop(); }
      p = p.replace(/^[\s,.;]+|[\s,.;]+$/g, ""); if (!p) return;
      const d = D.lignes.length - 1;
      if (d >= 0 && !suivre(D.lignes[d], p)) D.lignes[d] += " " + p; else D.lignes.push(p);
    });
  }
  /* le texte complet : les lignes finies + ce qu'elle est en train de dire */
  const toutDit = enCours => { const L = D.lignes.slice(), d = L.length - 1; enCours = (enCours || "").trim(); if (enCours) { if (d >= 0 && !suivre(L[d], enCours)) L[d] += " " + enCours; else L.push(enCours); } return L.join("\n"); };
  function voix() {
    D.etape = 0; D.lignes = D.texte ? D.texte.split("\n").filter(l => l.trim()) : []; D.z.classList.add("dv");
    const rt = D.z.querySelector('[data-dc="retour"]'); rt.hidden = false; rt.textContent = "Écrire";
    D.z.querySelector(".dc-t h2").textContent = "Dis-moi tout"; D.z.querySelector("#dc-p").textContent = "Le jour, l’heure, la cliente, la prestation";
    D.z.querySelector("#dc-c").innerHTML = `<p class="dv-dit" id="dv-dit" aria-live="polite"></p><div id="dv-l"></div>`;
    D.z.querySelector(".dc-b").innerHTML = `<div class="dv-ondes" id="dv-o" aria-hidden="true">${"<i></i>".repeat(7)}</div><button class="btn" data-dc="fini" id="dc-ok"></button><p class="dv-aide" id="dv-aide"></p>`;
    D.vus = 0; voixMontre("");
  }
  function voixMontre(enCours) {
    if (!D || D.etape !== 0) return;
    D.texte = toutDit(enCours); D.liste = D.garde.concat(lis(D.texte));
    const dit = D.z.querySelector("#dv-dit"), n = D.liste.length; let bout = (enCours || "").trim() || (D.derniere || "");
    dit.classList.toggle("ex", !bout); dit.classList.toggle("passe", !!bout && !enCours);
    bout = ecritBien(bout); dit.textContent = bout ? (bout.length > 56 ? "…" + bout.slice(-54).replace(/^\S*\s/, "") : bout) : "« Lundi 9 h, Inès, pose gel »";
    /* rangés par jour, dans l'ordre des heures ; seul le nouveau arrive en glissant */
    const parJour = {}; D.liste.forEach((x, i) => { const k = +x.jour; (parJour[k] = parJour[k] || []).push({ x, i }); });
    D.z.querySelector("#dv-l").innerHTML = Object.keys(parJour).sort((a, b) => a - b).map(k => `<div class="dc-j">${nomJour(new Date(+k))}</div><div class="dc-l">${parJour[k].sort((a, b) => a.x.m - b.x.m).map(({ x, i }) => {
      const qui = x.cli ? nomCli(x.cli) : x.cliChoix ? x.entendu || x.cliChoix[0].prenom || "" : x.neuve || "…";
      return `<div class="dc-r${i >= D.vus ? " dv-n" : ""}${i === n - 1 ? " dv-d" : ""}"><span class="h">${hx(x.m)}</span><span class="q"><b>${esc(qui)}</b><span>${x.presta ? esc(x.presta.nom) : i === n - 1 ? "…" : "À préciser"}</span></span></div>`; }).join("")}</div>`).join("");
    D.vus = n;
    const der = D.z.querySelector(".dv-d"), c = D.z.querySelector("#dc-c");
    if (der) { const a = der.getBoundingClientRect(), b = D.z.querySelector(".dc-b").getBoundingClientRect(); if (a.bottom > b.top - 8) c.scrollTop += a.bottom - b.top + 16; else if (a.top < c.getBoundingClientRect().top + 90) c.scrollTop += a.top - c.getBoundingClientRect().top - 90; }
    voixBouton();
  }
  /* 23/12 (Marie : « quand elle dit pose, c'est P-O-S-E ») : l'iPhone écrit « pause » ; à l'écran aussi on écrit le mot du métier */
  const ecritBien = t => metier(t).replace(new RegExp(B + "(p)auses?" + F + "(?!\\s+(?:d[ée]j|repas|midi|caf[ée]|clope))", "giu"), (m, p) => p + "ose");
  function voixBouton() {
    const b = D && D.z.querySelector("#dc-ok"); if (!b || D.etape !== 0) return; const n = D.liste.length;
    b.disabled = false; b.textContent = n ? `J’ai fini, voir ${n > 1 ? "les " + n + " rendez-vous" : "le rendez-vous"}` : ecoute ? "Je t’écoute…" : "Parler";
    b.classList.toggle("dv-attend", !n && !!ecoute);
    D.z.querySelector("#dv-aide").innerHTML = ecoute ? (n ? "Une erreur ? Dis « efface »" : "Prends ton temps, je range au fur et à mesure") : n ? '<button data-dc="mic">Continuer à parler</button>' : '<button data-dc="coller">Coller un texte</button>';
    D.z.querySelector("#dv-o").classList.toggle("on", !!ecoute);
  }
  /* les barres ne bougent que quand elle parle */
  let onde; function vibre(force) { const o = D && D.z.querySelector("#dv-o"); if (!o) return;
    [...o.children].forEach((i, k) => { i.style.transform = `scaleY(${(.25 + (force == null ? Math.random() : force * (.6 + .4 * Math.random())) * (1 - Math.abs(k - 3) * .16)).toFixed(2)})`; });
    clearTimeout(onde); onde = setTimeout(() => [...o.children].forEach(i => { i.style.transform = ""; }), 260); }
  function voixStop() { const e = ecoute; ecoute = null; if (e) { try { e.stop(); } catch (x) {} } }
  /* raison (outil de l'appli iPhone) : "coupe" = un appel, l'appli quittée, 3 min sans un mot ; "indispo" = Apple ne répond pas ; sinon = pas autorisé */
  function voixSansMicro(raison) { voixStop(); if (!D || D.etape !== 0) return;
    dit(raison === "coupe" ? "Je n’écoute plus. Touche pour continuer à parler" : raison === "indispo" ? "La dictée ne répond pas. Vérifie ta connexion, ou écris-les" : NATIF ? "Autorise le micro : Réglages de l’iPhone, puis Loginail" : "Autorise le micro dans les réglages, ou écris-les"); voixMontre(""); }
  async function voixEcoute() {
    if (ecoute) return; let enCours = "", rates = 0;
    const recoit = (texte, fini) => { if (!D || D.etape !== 0) return; rates = 0; if (texte.trim()) D.derniere = texte.trim(); if (fini) { range(texte); enCours = ""; } else enCours = texte; voixMontre(enCours); };
    /* coupure (une minute, silence) : ce qui était en cours est gardé, et on réécoute tout de suite tant qu'elle n'a pas fini */
    if (OUTIL) {
      const l = []; const moi = ecoute = { stop() { l.forEach(x => x.remove && x.remove()); OUTIL.arreter().catch(() => {}); } };
      try {
        l.push(await OUTIL.addListener("texte", e => { if (ecoute === moi) recoit(e.texte || "", !!e.fini); }), await OUTIL.addListener("niveau", e => { if (ecoute === moi) vibre(e.niveau); }), await OUTIL.addListener("erreur", e => { if (ecoute === moi) voixSansMicro(e && e.raison); }));
        await OUTIL.ecouter({ langue: "fr-FR", mots: [...new Set(clientes().map(c => c.prenom).concat(prestasDispo().map(p => p.nom)).filter(Boolean))].slice(0, 100) });
      } catch (x) { if (ecoute === moi) voixSansMicro(x && x.code); }
      return voixBouton();
    }
    const lance = () => {
      const rc = new Reco(); rc.lang = "fr-FR"; rc.continuous = true; rc.interimResults = true; let faits = 0;
      const moi = { stop() { try { rc.stop(); } catch (x) {} } }; ecoute = moi;
      rc.onresult = e => { if (ecoute !== moi) return; vibre(); let t = ""; for (let i = faits; i < e.results.length; i++) { if (e.results[i].isFinal) { faits = i + 1; recoit(e.results[i][0].transcript, true); t = ""; } else t += e.results[i][0].transcript; } if (t) recoit(t, false); };
      rc.onerror = e => { if (ecoute === moi && /not-allowed|service|audio-capture/.test(e.error || "")) voixSansMicro(); };
      rc.onend = () => { if (ecoute !== moi) return; if (enCours) { range(enCours); enCours = ""; voixMontre(""); } if (++rates > 8) { ecoute = null; return voixBouton(); } lance(); };
      try { rc.start(); } catch (x) { ecoute = null; }
    };
    lance(); voixBouton();
  }
  function parle() {
    if (D && D.etape === 0) return voixEcoute();
    const ta = D.z.querySelector("#dc-txt");
    if (OUTIL) { ta.blur(); D.voix = true; D.texte = ta.value; voix(); return voixEcoute(); }   /* l'appli iPhone écoute elle-même : plus besoin du micro du clavier */
    if (ecoute) { ecoute.stop(); return; }
    if (!Reco) { ta.focus(); return; }
    try {
      const r = new Reco(); r.lang = "fr-FR"; r.continuous = true; r.interimResults = true;
      base = ta.value ? ta.value.replace(/\s*$/, "\n") : "";
      r.onresult = e => { let fin = "", enCours = "";
        for (let i = 0; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) fin += t + "\n"; else enCours += t; }
        ta.value = base + fin + enCours; ta.scrollTop = ta.scrollHeight; compte(); };
      r.onend = () => { ecoute = null; micro(false); compte(); };
      r.onerror = e => { ecoute = null; micro(false); if (e.error === "not-allowed" || e.error === "service-not-allowed") { dit("Autorise le micro, ou touche le micro de ton clavier"); ta.focus(); } };
      r.start(); ecoute = r; micro(true);
    } catch (e) { ecoute = null; micro(false); ta.focus(); }
  }

  /* ---------- l'entrée, la 1re fois : en haut du Planning ; sur l'Accueil, c'est le pas 2 de « Tes 3 premiers pas » ----------
     23/12 (tour « plus intuitive », Marie : « ok ») : plus en haut de Clientèle. « Dicte ton planning » y parlait du Planning, au-dessus d'une liste de clientes. */
  const cleD = () => "loginail-dicte-vu-" + ((S.user && S.user.id) || "");
  const aDesRdv = () => (S.tous || []).concat(S.rdv || []).some(r => r && r.cliente_id && !r.exemple && !String(r.cliente_id).startsWith("exemple-"));
  /* 24/12 (Marie : « le gros carré, ça fait vraiment pas joli […] beaucoup plus fin, juste une petite bulle […] qu'il soit là que le premier jour ou le deuxième jour ») :
     une petite bulle dans la place vide à gauche des ronds (le planning ne descend plus), le 1er jour où elle ouvre son Planning et le lendemain, ou jusqu'à son 1er rendez-vous. */
  const cleJ = () => "loginail-ajout-rdv-1er-" + ((S.user && S.user.id) || "");
  const minuit = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const deuxJours = () => { try { const v = localStorage.getItem(cleJ()), d = v && new Date(+v);
      if (!d || isNaN(d)) { if (S.pret && S.onglet === "ag") localStorage.setItem(cleJ(), String(Date.now())); return true; }
      return Math.round((minuit(new Date()) - minuit(d)) / 864e5) < 2; } catch (e) { return true; } };
  const montreD = () => { try { if (localStorage.getItem(cleD())) return false; } catch (e) {} return window.__dicteForce || (!aDesRdv() && deuxJours()); };
  const MIC = '<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>';
  const CRAYON = '<svg viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>';
  const carteD = () => `<button class="dc-in" data-dc-in data-noter>${CRAYON}<span>Ajouter mes rendez-vous</span></button>`;
  ["ag"].forEach(k => { const v0 = VUES[k]; VUES[k] = () => { const h = v0(); if (!montreD()) return h;
    const f = document.createElement("div"); f.innerHTML = h; const t = f.querySelector(".tete");
    if (!t) return h; t.insertAdjacentHTML("afterbegin", carteD()); return f.innerHTML; }; });
  const st2 = document.createElement("style");
  st2.textContent = `
#E .dc.dv .dc-c{padding-bottom:210px}
#E .dv-dit{position:sticky;top:-16px;z-index:1;margin:-16px -16px 6px;padding:20px 20px 12px;min-height:62px;background:linear-gradient(to bottom,var(--creme,#EEF3F8) calc(100% - 12px),transparent);font:700 23px/1.32 LoginailTitre,Jost,sans-serif;letter-spacing:-.015em;color:var(--noir,#1F2B40);transition:color .25s ease;text-wrap:pretty}
#E .dv-dit.ex{color:#A9B3C2}
#E .dv-dit.passe{color:#7F8A9E}
#E .dc.dv .dc-r{cursor:default}
#E .dc-r.dv-n{animation:dvn .28s cubic-bezier(.23,1,.32,1)}
@keyframes dvn{from{opacity:0;transform:translateY(-10px)}}
#E .dv-ondes{display:flex;align-items:center;justify-content:center;gap:6px;height:52px;margin-bottom:10px;opacity:0;transition:opacity .2s}
#E .dv-ondes.on{opacity:1}
#E .dv-ondes i{width:6px;height:46px;border-radius:3px;background:var(--v-acc,#2F4C7A);transform:scaleY(.14);transition:transform .16s cubic-bezier(.23,1,.32,1)}
#E .dc.dv .dc-b{padding-top:34px;background:linear-gradient(to bottom,transparent,var(--creme,#EEF3F8) 34px)}
#E#E .dc-b .btn.dv-attend{background:#fff!important;background-image:none!important;color:var(--noir,#1F2B40)!important;-webkit-text-fill-color:currentColor}
#E .dv-aide{margin:10px 0 0;height:20px;font-size:14px;line-height:20px;text-align:center;color:var(--gris,#6E7A8E)}
#E .dv-aide button{border:0;background:none;padding:0 12px;font:inherit;font-weight:500;color:var(--v-acc,#2F4C7A);cursor:pointer}
@media (prefers-reduced-motion:reduce){#E .dc-r.dv-n{animation:none}}
#E .dv-ent{margin:2px 0 10px;font-size:14px;line-height:1.4;color:var(--gris,#6E7A8E)}
#E .dv-prop{margin-top:8px}#E .dv-prop:empty{display:none}
#E .dv-pas{display:flex;align-items:center;height:52px;margin-top:4px;font-size:15px}
#E .dv-pas span{flex:1;min-width:0;color:var(--gris,#6E7A8E)}
#E .dv-aut{height:44px;margin-top:2px;padding:0;border:0;background:none;color:var(--gris,#6E7A8E);font:400 14px/1 Jost,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
#E #dc-nom:focus,#E #dc-nom:focus-visible{outline:none;border-color:var(--v-acc,#2F4C7A);box-shadow:0 0 0 1px var(--v-acc,#2F4C7A)}
#E .dv-pas b{width:138px;flex:none;text-align:center;font-weight:500;font-variant-numeric:tabular-nums}
#E .dv-pas button{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:var(--creme,#EEF3F8);font:400 22px/1 Jost,sans-serif;color:var(--noir,#1F2B40);cursor:pointer;touch-action:manipulation}
#E .dv-pas button:active{transform:scale(.94)}
#E .dv-bas{display:flex;align-items:center;justify-content:space-between;min-height:44px;margin-top:14px}
#E .dv-bas .dc-suppr{margin:0;height:44px}
#E .dv-bon{height:44px;padding:0 20px;border:0;border-radius:999px;background:var(--v-acc,#2F4C7A);color:#fff;font:500 15px/1 Jost,sans-serif;cursor:pointer}
html.v9 body #E#E#E .av-tete>.dc-in{display:flex;align-items:center;gap:8px;flex:none;order:-1;height:44px;margin:0 auto 0 0;padding:0 16px 0 13px;border:0;border-radius:22px;background:var(--v-h1,#C8E6FC);color:var(--n9-nuit,#1C2B4B);font:500 15px/1 Jost,sans-serif;white-space:nowrap;cursor:pointer;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:transform .3s cubic-bezier(.2,.8,.2,1)}
html.v9 body #E#E#E .av-tete>.dc-in:active{transform:scale(1.04);transition-duration:.12s}
#E .dc-in svg{flex:none;width:18px;height:18px}
#E .dc-in svg,#E .dc-mic svg{stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
html.v9 body #E#E#E .av-tete:has(>.dc-in)>div:not(.v-ronds){display:none}
@media (max-width:370px){html.v9 body #E#E#E .av-tete>.dc-in{padding:0 12px;font-size:14px}#E .dc-in svg{display:none}}
@media (max-width:350px){html.v9 body #E#E#E .av-tete>.dc-in{padding:0 10px;font-size:13.5px}}
#E .dc-micz{display:flex;flex-direction:column;align-items:center;margin:22px 0 4px}
#E .dc-mic{position:relative;width:76px;height:76px;border:0;border-radius:50%;background:var(--v-acc,#2F4C7A);color:#fff;display:grid;place-items:center;cursor:pointer;transition:transform .12s,background .2s}
#E .dc-mic svg{width:30px;height:30px}
#E .dc-mic:active{transform:scale(.95)}
#E .dc-mic.on{background:#D6453D}
#E .dc-mic.on::before{content:"";position:absolute;inset:-8px;border-radius:50%;border:2px solid #D6453D;opacity:.5;animation:dcpouls 1.4s ease-out infinite}
@keyframes dcpouls{from{transform:scale(.9);opacity:.6}to{transform:scale(1.25);opacity:0}}
#E .dc-colle{height:44px;padding:0 22px;border-radius:999px;background:#fff;font-size:16px;font-weight:500}
#E .dc-mic-l{margin-top:10px;font-size:14px;color:var(--gris,#6E7A8E)}
#E .dc-zone textarea{min-height:150px!important;padding-bottom:16px!important}
@media (prefers-reduced-motion:reduce){#E .dc-mic.on::before{animation:none}}`;
  document.head.appendChild(st2);
  addEventListener("click", e => {
    const g = e.target.closest && e.target.closest('[data-dc-go],[data-a="recopie"]');
    if (g) { e.preventDefault(); e.stopPropagation(); ouvreDicte(); parle(); }   /* elle a touché « Dicte » : on écoute tout de suite */
  }, true);
})();
