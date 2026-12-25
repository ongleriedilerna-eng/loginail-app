/* ===== 14/12 PAUSE DU MIDI SOUPLE (Marie : « au lieu de faire une fermeture entre midi et 2 […] fermer combien de temps ? »,
   « J'aime bien le délire de la pause souple […] je peux déplacer le créneau moi-même avec le doigt », puis « Oui, code-la partout »).
   LA MÊME RÈGLE dans l'appli (ici), le site des salons (loginail-creer/resa-simu.js) et le serveur (serveur/sql/62-pause-souple.sql) :
   · « Je ferme le midi » de 12 h à 14 h = une pause de 2 h (sa durée = pf − pd) qui peut bouger d'1 h avant ou après
     (11 h → 15 h), dans les heures d'ouverture, toutes les 30 min à partir du début de cette plage ;
   · posée à la main par la pro ce jour-là (elle l'a fait glisser dans le Planning) : donnees.pauses["AAAA-MM-JJ"] = minutes
     de début → elle ne bouge plus (le site et le serveur la lisent) ;
   · sinon elle se met, parmi les places libres (sans rendez-vous), là où elle laisse le plus d'heures libres ; à égalité,
     la plus proche de son heure habituelle, puis la plus tard (les clientes du matin d'abord) ;
   · plage trop courte (salon qui ouvre tard…) ou plus aucune place libre : la pause reste à son heure habituelle.
   Tous les calculs de l'appli qui « sautaient » 12 h – 14 h passent par PS.h(horaires du jour, date) : ils reçoivent la pause de CE jour.
   Planning : la bande « Ta pause » glisse au doigt et s'aimante à la place libre la plus proche (jamais sur une cliente). ===== */
/* 15/12 BUG CORRIGÉ : S est un « const » d'app2.js, pas window.S : « window.S && S.rdv » donnait toujours une liste vide.
   La pause automatique de l'appli ne voyait donc AUCUN rendez-vous (elle se plaçait comme sur un agenda vide, pas comme le site et le serveur),
   et la bande pouvait se poser sur une cliente. Maintenant : typeof S. */
(function () {
  const vd = k => { try { window.vibreDeplace && window.vibreDeplace(k); } catch (_) {} };   /* 17/12 (Marie) : la vibration quand on déplace la pause, comme un rendez-vous (apple.js) */
  const PAS = 30, BOUGE = 60, CLE = "loginail-brouillon";
  const mn = t => { const m = /^(\d{1,2}):(\d{2})/.exec(typeof t === "string" ? t : ""); return m ? +m[1] * 60 + +m[2] : null; };
  const hh = m => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  const iso = j => { const d = new Date(j); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const site = () => ((typeof S !== "undefined") && S.site && S.site.donnees) || {};
  const donnees = () => { try { return JSON.parse(localStorage.getItem(CLE) || "null") || site(); } catch (e) { return site(); } };
  const PS = { on: true, pas: PAS, mn };

  /* la règle du jour : durée, plage où elle peut aller ; null = pas de pause ce jour-là */
  PS.regle = h => { if (!h) return null; const pd = mn(h.pd), pf = mn(h.pf); if (pd == null || pf == null || pf <= pd) return null;
    const ouv = mn(h.d) ?? 0, fer = mn(h.f) ?? 1440;
    return { pd, pf, z: pf - pd, w0: Math.max(ouv, pd - BOUGE), w1: Math.min(fer, pf + BOUGE), ouv, fer }; };
  /* 16/12 (Marie : « je veux pas que ça se superpose ») : une cliente notée sur la pause prend sa place ; la pause ne se dessine que sur
     le temps encore libre. PS.morceaux(a, b, R) → les morceaux de [a, b] sans rendez-vous, de 15 min au moins. */
  PS.morceaux = (a, b, R) => { let m = [[a, b]];
    (R || []).forEach(([x, y]) => { m = m.flatMap(([s, e]) => y <= s || x >= e ? [[s, e]] : [[s, Math.min(e, x)], [Math.max(s, y), e]].filter(([u, v]) => v > u)); });
    return m.filter(([u, v]) => v - u >= 15); };
  PS.hor = j => ((site().horaires || donnees().horaires) || [])[(new Date(j).getDay() + 6) % 7] || null;
  /* les rendez-vous du jour en minutes [début, fin] (annulés exclus) */
  /* 21/12 (Marie : sur un jour fermé, « j'ai voulu cliquer sur l'horaire du 14 pour pouvoir mettre une pause ») : les blocs « Fermé »
     (et les verrous « 🔒 Journée fermée » / « 🔒 Complet ») ferment le SITE, pas son temps à elle : ils ne prennent pas la place de la pause. */
  const VERROU = PS.verrou = r => !r.cliente_id && /^(Fermé|🔒 Journée fermée|🔒 Complet)/.test(r.titre || "");
  PS.occ = j => { const d0 = new Date(j); d0.setHours(0, 0, 0, 0); const k = d0.toDateString();
    return (((typeof S !== "undefined") && S.rdv) || []).filter(r => r.statut !== "annule" && !VERROU(r) && new Date(r.debut).toDateString() === k)
      .map(r => [(new Date(r.debut) - d0) / 6e4, (new Date(r.fin) - d0) / 6e4]); };
  /* 15/12 nuit (Marie : « faut juste qu'il y ait marqué enlever ma pause ou modifier ma pause », « 30 minutes, 1 heure, 1 h 30, 2 heures ») :
     la pause d'UN jour, posée à la main, dans donnees.pauses["AAAA-MM-JJ"] :
       "735"     = elle commence à 12 h 15, durée habituelle (comme le 14/12) ;
       "735+60"  = elle commence à 12 h 15 et dure 1 h (même un jour sans « Je ferme le midi ») ;
       "non"     = pas de pause ce jour-là.
     PS.jourP(j) → { s, z } (z null = durée habituelle), { non: true } ou null (rien de posé : pause automatique). */
  PS.jourP = j => { const k = iso(j), v = String((site().pauses || {})[k] ?? (donnees().pauses || {})[k] ?? "");
    if (v === "non") return { non: true }; const m = /^(\d{1,4})(?:\+(\d{1,4}))?$/.exec(v); return m ? { s: +m[1], z: m[2] ? +m[2] : null } : null; };
  /* 24/12 (Marie : « j'arrive pas à swiper ma semaine ») : la pause posée, le Planning se redessine un instant après. Si elle a déjà reposé le doigt,
     la case sous son doigt disparaissait et son glissé était perdu : on attend qu'elle l'ait relevé (et que son toucher ait compté). */
  let doigts = 0, leve = 0;
  const compte = e => { doigts = e.touches.length; if (!doigts) leve = Date.now(); };
  ["touchstart", "touchend", "touchcancel"].forEach(k => addEventListener(k, compte, { capture: true, passive: true }));
  PS.redessine = (depuis, n = 0) => {
    if (n < 40 && (doigts || (leve > depuis + 80 && Date.now() - leve < 350))) return void setTimeout(PS.redessine, 150, depuis, n + 1);
    if (typeof rendu === "function") (window.__agRedessine || rendu)();
  };
  PS.fixe = j => { const o = PS.jourP(j); return o && !o.non ? o.s : null; };
  /* elle pose sa pause à la main (null = elle redevient automatique) : gardé dans les données de son site, qui partent au serveur (app2.js, pousseSite) */
  /* m = minute de début (z = durée, gardée si on ne la donne pas), "non" = pas de pause ce jour-là, null = redevient automatique */
  /* 21/12 : posée par ELLE (pas par PS.suit), on retient la pause voulue [s0, e0] : PS.suit la recoupe autour des clientes ajoutées */
  PS.pose = (j, m, z, parSuit) => { if (z === undefined && m != null && m !== "non") { const o = PS.jourP(j); z = o && o.z ? o.z : null; }
    if (!parSuit) { const g = m != null && m !== "non" ? PS.regle(PS.hor(j)) : null, zz = z || (g && g.z); suitM(j, m != null && m !== "non" && zz ? { s0: +m, e0: +m + zz } : null); }
    if (m != null && m !== "non" && z) m = m + "+" + z; try { const b = JSON.parse(localStorage.getItem(CLE) || "null") || ((typeof S !== "undefined") && S.site && S.site.donnees && JSON.parse(JSON.stringify(S.site.donnees)));
    if (!b) return false;
    const auj = iso(new Date()), p = {}; Object.entries(b.pauses || {}).forEach(([k, v]) => { if (k >= auj) p[k] = v; });
    if (m == null) delete p[iso(j)]; else p[iso(j)] = String(m); b.pauses = p;
    if ((typeof S !== "undefined") && S.site && S.site.donnees) S.site.donnees.pauses = p;
    localStorage.setItem(CLE, JSON.stringify(b)); return true; } catch (e) { return false; } };
  /* ===== 21/12 (Marie : « si ça ajoute une fille, bah elle se met en fonction de la nouvelle personne ») : la pause qu'ELLE a posée
     (ex. de 19 h jusqu'à la fin de la journée) suit les rendez-vous ajoutés ensuite. Une cliente notée pendant la pause : la pause s'arrête
     quand elle arrive ; notée au tout début : la pause reprend après elle, jusqu'à la fin voulue. La cliente annulée ou déplacée : la pause
     redevient celle qu'elle avait posée. Changé dans donnees.pauses (PS.pose) : le site et le serveur rouvrent donc le temps rendu libre.
     Mémoire de la pause voulue, par jour : localStorage « loginail-pause-suit » = { "AAAA-MM-JJ": { s0, e0 } }. ===== */
  const SUIT = "loginail-pause-suit";
  const suitL = () => { try { return JSON.parse(localStorage.getItem(SUIT) || "{}") || {}; } catch (e) { return {}; } };
  function suitM(j, v) { try { const o = suitL(), auj = iso(new Date()), n = {}; Object.keys(o).forEach(k => { if (k >= auj) n[k] = o[k]; });
    if (v) n[iso(j)] = v; else delete n[iso(j)]; localStorage.setItem(SUIT, JSON.stringify(n)); } catch (e) {} }
  PS.suit = () => { if (typeof S === "undefined" || !S.rdv) return;
    const M = suitL(), auj = iso(new Date());
    Object.keys(M).forEach(k => { if (k < auj) return; const w = M[k]; if (!w || !(w.e0 > w.s0)) return;
      const j = new Date(k + "T00:00:00"), o = PS.jourP(j);
      if (o && o.non) return;   /* elle a enlevé sa pause ce jour-là */
      /* les morceaux libres (5 min au moins) de la pause voulue ; la 1re = la pause du jour */
      let L = [[w.s0, w.e0]];
      PS.occ(j).forEach(([x, y]) => { L = L.flatMap(([s, e]) => y <= s || x >= e ? [[s, e]] : [[s, Math.min(e, x)], [Math.max(s, y), e]].filter(([u, v]) => v - u >= 5)); });
      const P = L[0] || null, cur = o ? [o.s, o.s + (o.z || (PS.regle(PS.hor(j)) || {}).z || 0)] : null;
      if (P && cur && P[0] === cur[0] && P[1] === cur[1]) return;
      if (!P && !cur) return;
      PS.pose(j, P ? P[0] : null, P ? P[1] - P[0] : undefined, true); }); };
  /* à chaque dessin de l'appli, avant de dessiner (ajout, déplacement, annulation d'un rendez-vous, rendez-vous qui arrivent du serveur) */
  if (typeof rendu === "function") { const r0 = rendu; rendu = function () { try { PS.suit(); } catch (e) { console.warn(e); } return r0.apply(this, arguments); }; }
  const touche = (s, z, R) => R.some(x => x[0] < s + z && x[1] > s);
  /* les débuts libres de la plage (pour le doigt) */
  PS.debuts = (h, R) => { const g = PS.regle(h); if (!g || g.w1 - g.w0 < g.z) return []; const L = [];
    for (let s = g.w0; s + g.z <= g.w1; s += PAS) if (!touche(s, g.z, R)) L.push(s); return L; };
  /* 15/12 (Marie : « je le déplace, mais c'est bizarre », « prendre comme pause […] il y a marqué 12 h 15 ») : posée À LA MAIN, la pause va
     où elle veut dans ses heures d'ouverture (plus seulement 11 h → 15 h), au quart d'heure ; seule la pause AUTOMATIQUE garde sa plage d'1 h.
     Le site (resa-simu.js) et le serveur (sql/62) lisent déjà n'importe quelle minute posée à la main. */
  PS.quart = 15;
  /* la règle de CE jour : la pause habituelle, ou celle posée à la main avec sa durée ; null = pas de pause ce jour-là */
  /* 22/12 (Marie : « je bosse pas le samedi normalement, sauf que ce jour-là, j'ai décidé de bosser », et pas de « Pause ») : un jour de repos
     habituel n'a pas d'horaires (h vide) : la pause qu'ELLE y pose compte quand même, dans les heures de sa semaine (la plus tôt, la plus tard),
     élargies à la pause elle-même. Rien ne change pour le site : ce jour-là, il ne propose toujours aucune heure. */
  const ferme = h => !(h && h.d && h.f);
  PS.semaine = () => { let a = 1440, b = 0; [].concat(site().horaires || donnees().horaires || []).forEach(h => { if (ferme(h)) return; a = Math.min(a, mn(h.d) ?? a); b = Math.max(b, mn(h.f) ?? b); });
    return b > a ? [a, b] : [480, 1200]; };
  PS.regleJ = (h, j) => { const o = j ? PS.jourP(j) : null; if (o && o.non) return null;
    if (o && o.z) { const w = ferme(h) ? PS.semaine() : null, ouv = w ? Math.min(w[0], o.s) : mn(h.d) ?? 0, fer = w ? Math.max(w[1], o.s + o.z) : mn(h.f) ?? 1440; return { pd: o.s, pf: o.s + o.z, z: o.z, w0: o.s, w1: o.s + o.z, ouv, fer, main: true }; }
    return PS.regle(h); };
  PS.libres = (h, R, j) => { const g = PS.regleJ(h, j); if (!g) return []; const L = [];
    for (let s = Math.ceil(g.ouv / PS.quart) * PS.quart; s + g.z <= g.fer; s += PS.quart) if (!touche(s, g.z, R || [])) L.push(s); return L; };
  /* qui gêne à cette place (le 1er rendez-vous touché), pour le dire avec son prénom */
  PS.gene = (j, s, z) => { const d0 = new Date(j); d0.setHours(0, 0, 0, 0); const k = d0.toDateString();
    return (((typeof S !== "undefined") && S.rdv) || []).filter(r => r.statut !== "annule" && !VERROU(r) && new Date(r.debut).toDateString() === k)
      .find(r => (new Date(r.debut) - d0) / 6e4 < s + z && (new Date(r.fin) - d0) / 6e4 > s) || null; };
  PS.touche = touche;
  /* la pause du jour [début, fin] en minutes, ou null ; score(mur) = nombre d'heures libres avec ce mur */
  PS.place = (h, j, R, score) => { const g = PS.regleJ(h, j); if (!g) return null;
    const f = PS.fixe(j); if (f != null) return [f, f + g.z];
    if (g.w1 - g.w0 < g.z) return [g.pd, g.pf];
    const L = PS.debuts(h, R || []); if (!L.length) return [g.pd, g.pf];
    const mi = (g.pd + g.pf) / 2; let m = null, bs = -1, bd = 1e9;
    L.forEach(s => { const n = score ? score([s, s + g.z]) : 0, d = Math.abs(s + g.z / 2 - mi); if (n > bs || (n === bs && d <= bd)) { m = s; bs = n; bd = d; } });
    return [m, m + g.z]; };
  /* la durée qui compte pour placer la pause : la prestation choisie dans « Partager mes dispos » (le même calcul y est fait),
     sinon sa prestation du milieu (la médiane), sinon 1 h : le Planning et « Partager mes dispos » montrent ainsi la même pause */
  PS.duree = () => { try { const l = (typeof prestasDispo === "function" ? prestasDispo() : []).filter(p => +p.duree > 0);
    const n = localStorage.getItem("loginail-dispos-presta"), p = l.find(x => x.nom === n); if (p) return Math.max(15, +p.duree);
    const t = l.map(x => +x.duree).sort((a, b) => a - b); if (t.length) return Math.max(30, t[Math.floor(t.length / 2)]); } catch (e) {} return 60; };
  /* score par défaut : le nombre d'heures libres ce jour-là avec ce mur (rangées comme dans « Partager mes dispos ») */
  PS.score1h = (h, R, j) => { const g = PS.regle(h); if (!g) return () => 0; const dur = PS.duree();
    const n0 = new Date(), deja = j && new Date(j).toDateString() === n0.toDateString() ? n0.getHours() * 60 + n0.getMinutes() + 60 : -1;
    const avant = deja > g.ouv ? [[g.ouv, deja]] : [];
    return w => { if (typeof window.colleDispos === "function") return window.colleDispos(g.ouv, g.fer, dur, avant.concat([w]), R).length;
      let n = 0; for (let t = g.ouv; t + dur <= g.fer; t += PAS) if (!(t < w[1] && t + dur > w[0]) && !touche(t, dur, R) && t >= deja) n++; return n; }; };
  /* les horaires du jour, avec pd / pf = la pause de CE jour (copie ; sans pause = rendu tel quel) */
  PS.h = (h, j, score, R) => { if (!h) return h; if (!PS.regleJ(h, j)) return PS.regle(h) ? Object.assign({}, h, { pd: null, pf: null }) : h; const r = R || PS.occ(j);
    const p = PS.place(h, j, r, score || PS.score1h(h, r, j)); return p ? Object.assign({}, h, { pd: hh(p[0]), pf: hh(p[1]) }) : h; };
  window.PS = PS;

  /* ---------- la bande du Planning qui glisse au doigt ---------- */
  const st = document.createElement("style");
  st.textContent = `.v-pause.ps-gl{pointer-events:auto!important;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;cursor:grab;flex-direction:column;gap:1px;z-index:3;background:repeating-linear-gradient(135deg,color-mix(in srgb,var(--v-acc,#2F4C7A) 10%,#fff) 0 7px,color-mix(in srgb,var(--v-acc,#2F4C7A) 17%,#fff) 7px 14px)!important;box-shadow:0 0 0 1.5px color-mix(in srgb,var(--v-acc,#2F4C7A) 30%,transparent);transition:box-shadow .2s ease}
.v-pause.ps-gl b{font:600 13px Jost,sans-serif}.v-pause.ps-gl small{font:400 11.5px Jost,sans-serif;opacity:.75}
.v-pause.ps-gl.ps-tenu{cursor:grabbing;scale:1.035;box-shadow:0 14px 28px -8px rgba(28,43,75,.4),0 0 0 2px var(--v-acc,#2F4C7A);transition:scale .22s cubic-bezier(.3,1.5,.5,1),box-shadow .22s ease}
/* 15/12 : au-dessus d'une cliente, la bande pâlit et dit qui est là ; lâchée, elle file à la place libre la plus proche */
.v-pause.ps-gl.ps-sur{opacity:.6}
.v-pause.ps-gl.ps-va{transition:translate .26s cubic-bezier(.2,.9,.25,1),height .26s cubic-bezier(.2,.9,.25,1),scale .22s ease,box-shadow .2s ease,opacity .2s ease}
.v-pause.ps-gl.ps-non{animation:psNon .32s ease}
@keyframes psNon{25%{translate:6px 0}50%{translate:-5px 0}75%{translate:3px 0}}
@media (prefers-reduced-motion:reduce){.v-pause.ps-gl.ps-non{animation:none}.v-pause.ps-gl.ps-va{transition:opacity .15s ease}.v-pause.ps-gl.ps-tenu{scale:1;transition:none}}`;
  document.head.appendChild(st);
  const hm = m => m >= 1440 ? "minuit" : Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");
  PS.texte = (a, b, fixe) => `<b>Ta pause, ${hm(a)} – ${hm(b)}</b><small>glisse-la ou touche-la</small>`;
  /* 15/12 (Marie : « c'est 11 h, 13 h, 11 h 30, 13 h 30… je le déplace, mais c'est bizarre ») : avant, la bande suivait le doigt mais ses heures
     sautaient d'une place libre à l'autre (toutes les 30 min, seulement entre 11 h et 15 h) : ce qui était écrit ne correspondait pas à l'endroit
     où elle était. Maintenant : la bande colle au doigt (1:1, freinée doucement au-delà des heures d'ouverture), ses heures suivent au quart
     d'heure près, au-dessus d'une cliente elle pâlit et dit « Léa est là » ; lâchée, elle file en 0,26 s à la place libre la plus proche. */
  const caoutchouc = d => Math.sign(d) * (Math.abs(d) * 60 * .55) / (60 + .55 * Math.abs(d));   /* au-delà du bord : de moins en moins */
  /* 16/12 (Marie : « je l'ai glissée, elle était à midi, je peux plus la remettre », « si je la bouge entre deux clientes, il faut qu'elle se
     mette elle-même […] si j'ai 30 minutes, elle se met à 30 minutes ») : lâchée, la pause va dans le trou libre le plus proche du doigt ; si le
     trou est plus court qu'elle, elle prend la taille du trou (15 min au moins). Sa durée voulue est gardée (loginail-pause-voulue) : remise
     dans un grand trou, elle reprend sa durée. */
  const VOULU = "loginail-pause-voulue";
  const voulu = (j, z) => { try { const o = JSON.parse(localStorage.getItem(VOULU) || "{}"), k = iso(j);
    if (z === undefined) return o[k] || null; const auj = iso(new Date()), n = {}; Object.keys(o).forEach(x => { if (x >= auj) n[x] = o[x]; });
    n[k] = z; localStorage.setItem(VOULU, JSON.stringify(n)); } catch (e) { return null; } };
  /* où va la pause lâchée à t (minute de début) : [début, durée] dans le trou libre le plus proche, ou null */
  PS.trou = (t, z, Z, R, ouv, fer) => { let m = null, bd = 1e9;
    PS.morceaux(ouv, fer, R).forEach(([ga, gb]) => { const d = Math.min(Z, gb - ga), s = Math.max(ga, Math.min(gb - d, Math.round(t / PS.quart) * PS.quart)),
      e = Math.abs(s + d / 2 - (t + z / 2)); if (e < bd) { bd = e; m = [s, d]; } });
    return m; };
  /* 16/12 soir (Marie : « des fois je vais pour glisser en bas, et au lieu de glisser en bas j'appuie sur la pause », « faut vraiment être
     appuyé, genre 0,4 seconde ») : avant, la bande s'attrapait dès qu'on la touchait, donc faire défiler la journée en partant d'elle la
     déplaçait. Maintenant, comme un rendez-vous : il faut RESTER APPUYÉE 0,4 s ; alors la bande se soulève (elle grossit un peu, ombre)
     et suit le doigt. Le doigt qui part avant 0,4 s fait défiler la journée normalement ; un simple toucher ouvre toujours « Ta pause ». */
  const TENIR = 400, BOUGE_AVANT = 8;
  let G = null;
  /* 20/12 (Marie : « déplacer la pause aussi doit s'afficher en grand ») : comme un rendez-vous, la pause tenue se montre EN GRAND au-dessus du pouce
     (glisse-bulle.js) : « Ta pause » et ses heures, qui suivent le doigt ; « Plus de place libre » en rouge au-dessus d'une cliente */
  const aJ = (j, m) => { const d = new Date(j); d.setHours(0, 0, 0, 0); d.setMinutes(Math.round(m)); return d; };
  const GI = i => { try { window.__glisseInfo && window.__glisseInfo(i); } catch (_) {} };
  const bulle = (g, x, y, P, t) => { const a = P ? P[0] : Math.round(t / PS.quart) * PS.quart, z = P ? P[1] : g.z;
    GI({ el: g.b, deb: aJ(S.jour, a), fin: aJ(S.jour, a + z), x, y, non: !P, nom: "Ta pause", ligne2: P ? "" : "Plus de place libre" }); };
  const finTenue = () => { if (G && G.sc) G.sc.style.overflowY = G.ov || ""; };
  const oublie = () => { if (!G) return; clearTimeout(G.tm); finTenue(); G.b.classList.remove("ps-tenu"); if (G.tenu) GI(null); G = null; };
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest && e.target.closest(".v-pause.ps-gl"); if (!b || (e.pointerType === "mouse" && e.button)) return;
    e.stopPropagation(); if (G) oublie();
    const pap = b.closest(".pap"), plh = parseFloat(getComputedStyle(pap).getPropertyValue("--plh")) || 30, h = PS.hor(S.jour), g = PS.regleJ(h, S.jour), R = PS.occ(S.jour);
    if (!g) return;
    const a = +b.dataset.a, u = b.dataset.u != null ? +b.dataset.u : a, v = voulu(S.jour), ppm = plh / 30;
    G = { b, id: e.pointerId, x0: e.clientX, y0: e.clientY, a, u, z: g.z, Z: v && v.de === g.z ? Math.max(v.z, g.z) : g.z, ppm, R, ouv: g.ouv, fer: g.fer, lo: Math.ceil(g.ouv / PS.quart) * PS.quart, hi: g.fer - g.z,
      t: a, vu: null, tenu: false, bouge: false, h0: b.style.height, autres: [...pap.querySelectorAll(".v-pause.ps-gl")].filter(x => x !== b) };
    b.classList.remove("ps-va", "ps-non");
    /* au bout de 0,4 s sans bouger : elle se soulève, la journée ne défile plus, elle suit le doigt */
    G.tm = setTimeout(() => { if (!G || G.b !== b || !b.isConnected) return; G.tenu = true; b.classList.add("ps-tenu"); vd("prend"); bulle(G, G.x0, G.y0, [G.a, G.z]);
      const sc = b.closest(".vue"); if (sc) { G.sc = sc; G.ov = sc.style.overflowY; sc.style.overflowY = "hidden"; }
      try { b.setPointerCapture(G.id); } catch (x) {} }, TENIR);
  }, true);
  /* tenue : la page ne défile pas sous le doigt (iPhone) */
  document.addEventListener("touchmove", e => { if (G && G.tenu && e.cancelable) e.preventDefault(); }, { capture: true, passive: false });
  document.addEventListener("contextmenu", e => { if (e.target.closest && e.target.closest(".v-pause.ps-gl")) e.preventDefault(); }, true);
  document.addEventListener("pointermove", e => {
    if (!G || e.pointerId !== G.id) return;
    if (!G.tenu) { if (Math.hypot(e.clientX - G.x0, e.clientY - G.y0) > BOUGE_AVANT) oublie(); return; }   /* elle fait défiler : on laisse */
    e.preventDefault();
    if (!G.bouge && Math.abs(e.clientY - G.y0) < 4) return;
    if (!G.bouge) { G.bouge = true; G.b.style.height = (G.z * G.ppm) + "px"; G.autres.forEach(x => { x.style.visibility = "hidden"; }); }
    let t = G.a + (e.clientY - G.y0) / G.ppm;
    if (t < G.lo) t = G.lo + caoutchouc(t - G.lo); else if (t > G.hi) t = G.hi + caoutchouc(t - G.hi);
    G.t = t; G.b.style.translate = `0 ${(t - G.u) * G.ppm}px`;
    const P = PS.trou(t, G.z, G.Z, G.R, G.ouv, G.fer), k = P ? P.join("+") : "";
    bulle(G, e.clientX, e.clientY, P, t);
    if (k === G.vu) return; if (G.vu != null) vd(P ? "cran" : "non"); G.vu = k;
    G.b.classList.toggle("ps-sur", !P);
    G.b.innerHTML = P ? PS.texte(P[0], P[0] + P[1], true) : "<b>Plus de place libre</b><small>lâche, elle reste où elle était</small>";
  }, { capture: true, passive: false });
  /* 22/12 : la fenêtre « Ta pause » s'ouvre dès que le doigt se lève ; le clic du MÊME toucher tombait alors sur le voile et la refermait aussitôt
     (moteur Safari, vue Jour, tous les jours). Ce clic-là, et lui seul, est avalé. */
  let AVALE = 0;
  addEventListener("click", e => { if (!AVALE) return; const t = Date.now() - AVALE; AVALE = 0; if (t < 450) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  const lache = e => {
    if (!G || e.pointerId !== G.id) return; clearTimeout(G.tm); finTenue(); const g = G; G = null; e.stopPropagation(); if (g.tenu) GI(null);
    /* 15/12 nuit : un simple toucher (lâché avant 0,4 s) ouvre « Ta pause » ; le clic qui suit est avalé (PS.glisseA) */
    if (!g.tenu) { PS.glisseA = Date.now(); if (e.type === "pointerup" && PS.feuillePause) { AVALE = Date.now(); PS.feuillePause(S.jour); } return; }
    PS.glisseA = Date.now();
    g.b.classList.remove("ps-tenu", "ps-sur"); g.b.classList.add("ps-va");
    if (!g.bouge) { vd("lache"); return; }   /* tenue puis lâchée sur place : elle se repose, rien ne change */
    const P = PS.trou(g.t, g.z, g.Z, g.R, g.ouv, g.fer), remet = () => { g.b.style.translate = ""; g.b.style.height = g.h0; g.autres.forEach(x => { x.style.visibility = ""; }); };
    if (!P || (P[0] === g.a && P[1] === g.z)) { remet(); vd(P ? "lache" : "non"); g.b.innerHTML = PS.texte(g.a, g.a + g.z, true);
      if (!P && typeof dit === "function") { g.b.classList.add("ps-non"); dit("Pas d'autre place libre pour ta pause ce jour-là"); } return; }
    g.b.style.translate = `0 ${(P[0] - g.u) * g.ppm}px`; g.b.style.height = (P[1] * g.ppm) + "px"; g.b.innerHTML = PS.texte(P[0], P[0] + P[1], true);
    if (!PS.pose(S.jour, P[0], P[1])) { vd("non"); remet(); return; }
    vd("pose");
    voulu(S.jour, { z: g.Z, de: P[1] });
    if (P[1] < g.Z && typeof dit === "function") dit(`Ta pause : ${hm(P[0])} – ${hm(P[0] + P[1])} ✓`);
    setTimeout(PS.redessine, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 280, Date.now());
  };
  document.addEventListener("pointerup", lache, true);
  document.addEventListener("pointercancel", lache, true);
  /* un toucher sur la bande ne doit pas ouvrir « Nouveau rendez-vous » */
  document.addEventListener("click", e => { if (e.target.closest && e.target.closest(".v-pause.ps-gl")) { e.stopPropagation(); e.preventDefault(); } }, true);
})();

/* ===== 15/12 nuit (Marie : « je trouve ça un peu dommage parce que du coup, je peux pas glisser les pauses ») :
   en 3 jours et en Semaine aussi, la bande « Pause » glisse au doigt, VERS LE HAUT OU LE BAS seulement :
   un glissé de côté reste le changement de semaine (agenda-vues.js), un simple toucher ouvre toujours la fenêtre de l'heure.
   Mêmes règles qu'en Jour : elle colle au doigt (freinée au-delà des heures d'ouverture), ses heures suivent au quart d'heure,
   au-dessus d'une cliente elle pâlit et dit son prénom, lâchée elle file à la place libre la plus proche (PS.pose). Pas sur un jour passé. ===== */
(function () {
  const vd = k => { try { window.vibreDeplace && window.vibreDeplace(k); } catch (_) {} };   /* 17/12 (Marie) : la vibration quand on déplace la pause, comme un rendez-vous (apple.js) */
  if (!window.PS) return;
  const PS = window.PS, Q = PS.quart;
  const hC = (m, e) => { const q = Math.floor(m / 60) + e + "h"; return m % 60 ? q + e + String(m % 60).padStart(2, "0") : q; }, hm2 = m => hC(m, "");   /* comme les cases de la semaine : 12h15 (3 jours : 12 h 15), D531 */
  const hm = m => m >= 1440 ? "minuit" : Math.floor(m / 60) + " h" + (m % 60 ? " " + String(m % 60).padStart(2, "0") : "");
  const caou = d => Math.sign(d) * (Math.abs(d) * 60 * .55) / (60 + .55 * Math.abs(d));
  /* minute ↔ y dans la colonne, d'après les traits des heures (les heures n'ont pas toutes la même hauteur, repartit) */
  const points = col => { const z = col.parentElement, r = col.getBoundingClientRect();
    return [[r.top, +z.dataset.debut]].concat([...col.querySelectorAll("u[data-m]")].map(u => [u.getBoundingClientRect().top, +u.dataset.m]), [[r.bottom, +z.dataset.fin]]); };
  const minA = (P, y) => { for (let i = 1; i < P.length; i++) { const [y0, m0] = P[i - 1], [y1, m1] = P[i]; if (y <= y1 || i === P.length - 1) return m0 + (m1 - m0) * ((y - y0) / ((y1 - y0) || 1)); } return P[0][1]; };
  const yDe = (P, m) => { for (let i = 1; i < P.length; i++) { const [y0, m0] = P[i - 1], [y1, m1] = P[i]; if (m <= m1 || i === P.length - 1) return y0 + (y1 - y0) * ((m - m0) / ((m1 - m0) || 1)); } return P[0][0]; };
  const st = document.createElement("style");
  st.textContent = `#E .av-pz.pz-gl{pointer-events:auto;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;cursor:grab}
#E .av-pz.pz-tenu{z-index:4;cursor:grabbing;flex-direction:column;gap:1px;background:repeating-linear-gradient(135deg,var(--rvc-r1,color-mix(in srgb,var(--v-acc,#2F4C7A) 12%,#fff)) 0 7px,var(--rvc-r2,color-mix(in srgb,var(--v-acc,#2F4C7A) 20%,#fff)) 7px 14px);box-shadow:0 10px 22px -8px rgba(28,43,75,.45),0 0 0 1.5px var(--v-acc,#2F4C7A);scale:1.05;transition:scale .22s cubic-bezier(.3,1.5,.5,1)}
#E .av-pz.pz-tenu span{font-weight:600;font-variant-numeric:tabular-nums}
#E .av-pz.pz-sur{opacity:.6}
#E .av-pz.pz-va{transition:top .26s cubic-bezier(.2,.9,.25,1),height .26s cubic-bezier(.2,.9,.25,1),scale .22s ease,opacity .2s ease}
#E .av-pz.pz-non{animation:psNon .32s ease}
@media (prefers-reduced-motion:reduce){#E .av-pz.pz-va{transition:opacity .15s ease}#E .av-pz.pz-non{animation:none}#E .av-pz.pz-tenu{scale:1;transition:none}}`;
  document.head.appendChild(st);
  /* 16/12 soir (Marie : « faut vraiment être appuyé, genre 0,4 seconde ») : ici aussi, RESTER APPUYÉE 0,4 s ; la bande se soulève,
     puis suit le doigt. Bouger avant = les heures défilent ou la semaine glisse, comme partout ailleurs ; un toucher = la fenêtre « Ta pause ». */
  const TENIR = 400, BOUGE_AVANT = 8;
  let G = null, avale = 0;
  /* 20/12 : ici aussi, la pause tenue se montre en grand au-dessus du pouce (glisse-bulle.js), avec son jour */
  const JRS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const aJ = (j, m) => { const d = new Date(j); d.setHours(0, 0, 0, 0); d.setMinutes(Math.round(m)); return d; };
  const GI = i => { try { window.__glisseInfo && window.__glisseInfo(i); } catch (_) {} };
  const bulle = (g, x, y, q, r) => GI({ el: g.b, deb: aJ(g.j, q), fin: aJ(g.j, q + g.z), x, y, non: !!r, nom: "Ta pause",
    ligne2: r ? (r.cliente_id ? String(nomRdv(r)).split(" ")[0] + " est là" : "Plus de place libre") : JRS[g.j.getDay()] + "\u00a0" + g.j.getDate() });
  const oublie = () => { if (!G) return; clearTimeout(G.tm); if (G.on) GI(null); G = null; };
  const texte = (b, a, z, trois) => { b.innerHTML = trois ? `<span>${hC(a, "\u202f")} – ${hC(a + z, "\u202f")}</span>` : `<span>${hm2(a)}</span><span>${hm2(a + z)}</span>`; };
  document.addEventListener("pointerdown", e => {
    const b = e.target.closest && e.target.closest(".vue.on .av-pz.pz-gl"); if (!b || (e.pointerType === "mouse" && e.button)) return;
    const col = b.closest(".av-col"), j = new Date(col.dataset.avJ), h = PS.hor(j), g = PS.regleJ(h, j); if (!g) return;
    const R = PS.occ(j);
    oublie();
    G = { b, col, j, x0: e.clientX, y0: e.clientY, id: e.pointerId, a: +(b.dataset.p || b.dataset.de), z: g.z, R, V: PS.libres(h, R, j), lo: Math.ceil(g.ouv / Q) * Q, hi: g.fer - g.z, on: false, s: +(b.dataset.p || b.dataset.de), vu: null, trois: !!b.closest(".av-g3") };
    /* au bout de 0,4 s sans bouger : elle se soulève et ne lâche plus le doigt */
    G.tm = setTimeout(() => { if (!G || G.b !== b || !b.isConnected) return; G.on = true; G.P = points(G.col); G.y1 = yDe(G.P, G.a);
      const zg = b.closest(".av-g"); if (zg) { G.zg = zg; G.ov = zg.style.overflowY; zg.style.overflowY = "hidden"; }
      b.classList.remove("pz-va", "pz-non"); b.classList.add("pz-tenu"); vd("prend"); bulle(G, G.x0, G.y0, G.a, null); try { b.setPointerCapture(G.id); } catch (x) {} }, TENIR);
  }, true);
  document.addEventListener("touchmove", e => { if (G && G.on && e.cancelable) e.preventDefault(); }, { capture: true, passive: false });
  document.addEventListener("contextmenu", e => { if (e.target.closest && e.target.closest(".av-pz.pz-gl")) e.preventDefault(); }, true);
  document.addEventListener("pointermove", e => {
    if (!G || e.pointerId !== G.id) return;
    const dx = e.clientX - G.x0, dy = e.clientY - G.y0;
    /* 24/12 (Marie : « j'arrive pas à swiper ma semaine ») : tenue puis partie de côté = elle change de semaine, la pause (de haut en bas seulement) reste où elle est */
    if (G.on && !G.bouge && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy) * 1.2) return lache(null);
    if (!G.on) { if (Math.hypot(dx, dy) > BOUGE_AVANT) oublie(); return; }   /* parti avant 0,4 s : défilement ou semaine qui glisse */
    e.preventDefault(); e.stopPropagation(); if (!G.bouge && Math.abs(dy) < 4) return; G.bouge = true;
    let t = minA(G.P, G.y1 + dy);
    if (t < G.lo) t = G.lo + caou(t - G.lo); else if (t > G.hi) t = G.hi + caou(t - G.hi);
    const top0 = G.P[0][0], y = yDe(G.P, t); G.b.style.top = (y - top0) + "px"; G.b.style.height = Math.max(8, yDe(G.P, t + G.z) - y) + "px";
    const q = Math.max(G.lo, Math.min(G.hi, Math.round(t / Q) * Q)), V = G.V;
    G.s = V.length ? V.reduce((x, v) => Math.abs(v - t) < Math.abs(x - t) ? v : x, V[0]) : G.a;
    if (q !== G.vu) G.r = PS.touche(q, G.z, G.R) && PS.gene(G.j, q, G.z);
    bulle(G, e.clientX, e.clientY, q, G.r);
    if (q === G.vu) return; if (G.vu != null) vd("cran"); G.vu = q;
    const r = G.r;
    G.b.classList.toggle("pz-sur", !!r);
    if (r) G.b.innerHTML = `<span>${r.cliente_id ? esc(String(nomRdv(r)).split(" ")[0]) : "Occupé"}</span>`; else texte(G.b, q, G.z, G.trois);
  }, { capture: true, passive: false });
  const lache = e => {
    if (!G || (e && e.pointerId !== G.id)) return; clearTimeout(G.tm); const g = G; G = null;
    if (!g.on) return;
    GI(null);   /* un simple toucher : la fenêtre « Ta pause » s'ouvre, comme avant */
    avale = PS.glisseA = Date.now(); if (e) e.stopPropagation();
    if (g.zg) g.zg.style.overflowY = g.ov || "";
    g.b.classList.remove("pz-tenu", "pz-sur"); g.b.classList.add("pz-va");
    const top0 = g.P[0][0], pose = s => { const y = yDe(g.P, s); g.b.style.top = (y - top0) + "px"; g.b.style.height = (yDe(g.P, s + g.z) - y) + "px"; };
    if (!g.bouge) { vd("lache"); return; }   /* tenue puis lâchée sur place : elle se repose, rien ne change */
    if (g.s === g.a) { pose(g.a); g.b.innerHTML = window.__pzTexte ? __pzTexte(+g.b.dataset.de, +g.b.dataset.aMin) : "<span>Pause</span>"; if (window.__pzAjuste && g.b.parentElement) __pzAjuste(g.b.parentElement);   /* 18/12 : remise en place, elle garde ses heures (agenda-vues.js) */ vd(g.V.length < 2 ? "non" : "lache");
      if (g.V.length < 2 && typeof dit === "function") { g.b.classList.add("pz-non"); dit("Pas d'autre place libre pour ta pause ce jour-là"); } return; }
    pose(g.s); texte(g.b, g.s, g.z, g.trois);
    if (!PS.pose(g.j, g.s)) { vd("non"); pose(g.a); return; }
    vd("pose");
    if (typeof dit === "function") dit(`Ta pause : ${hm(g.s)} – ${hm(g.s + g.z)} ✓`);
    setTimeout(PS.redessine, matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 280, Date.now());
  };
  document.addEventListener("pointerup", lache, true);
  document.addEventListener("pointercancel", e => { if (G && G.on) lache(e); else oublie(); }, true);
  /* après un glissé, le « clic » qui suit n'ouvre pas la fenêtre de l'heure */
  document.addEventListener("click", e => { if (Date.now() - avale < 450 && e.target.closest && e.target.closest(".vue.on .av-g")) { e.stopPropagation(); e.preventDefault(); } }, true);
})();


/* ===== 15/12 nuit (Marie : « quand je clique dessus, il y a marqué Nouveau rendez-vous […] faut juste qu'il y ait marqué
   enlever ma pause ou modifier ma pause », « quand elle appuie sur Prendre comme pause, il est marqué 30 minutes, 1 heure, 1 h 30, 2 heures »).
   · toucher la pause (Jour, 3 jours, Semaine) → fenêtre « Ta pause » : combien de temps (30 min · 1 h · 1 h 30 · 2 h) et « Enlever ma pause » ;
   · « Prendre comme pause » (fenêtre d'une heure, suite.js) → « Combien de temps ? » puis elle est posée.
   Tout vaut pour CE jour seulement (PS.pose → donnees.pauses) ; la pause de tous les jours reste « Je ferme le midi » (Mon site › Horaires). ===== */
(function () {
  const PS = window.PS; if (!PS) return;
  const DUREES = [30, 60, 90, 120], p2 = n => String(n).padStart(2, "0");
  const hm = m => m >= 1440 ? "minuit" : Math.floor(m / 60) + " h" + (m % 60 ? " " + p2(m % 60) : "");
  const duree = z => z < 60 ? z + " min" : hm(z);
  const jourTxt = j => `${JOURS[(j.getDay() + 6) % 7]} ${j.getDate() === 1 ? "1er" : j.getDate()} ${MOIS[j.getMonth()]}`;
  const st = document.createElement("style");
  st.textContent = `#E .feuille .pz-sous{text-align:center;font-size:14px;color:var(--gris,#6B625C);margin-top:4px}
#E .feuille .pz-lab{margin:18px 2px 0;font-size:13px;color:var(--gris,#6B625C);text-align:center}
#E .feuille .pz-durees{margin-top:8px}
#E .feuille .pz-durees button{font-size:14.5px}
html body #E#E .feuille .btn.pz-enlever{display:block;width:100%;margin-top:16px!important;border-radius:999px!important;background:#fff!important;box-shadow:none!important;transition:transform .1s ease-out}
html body #E#E .feuille .btn.pz-enlever:active{transform:scale(.97)}
#E .feuille .pz-note{text-align:center;font-size:12.5px;color:var(--gris,#6B625C);margin-top:10px}
#E .feuille .pz-non{animation:psNon .32s ease}
@media (prefers-reduced-motion:reduce){#E .feuille .pz-non{animation:none}}`;
  document.head.appendChild(st);
  let F = null;   /* la fenêtre ouverte : { j, s (début), z (durée), mode: "modif" | "prendre" } */
  const pills = on => `<div class="s5-quarts pz-durees">${DUREES.map(d => `<button data-pz-d="${d}" class="${d === on ? "on" : ""}">${duree(d)}</button>`).join("")}</div>`;

  /* ---------- 20/12 (Marie : « au lieu de mettre 30 minutes, 1 heure… un cercle ; elle met son pouce dessus, elle fait le rond du cercle,
     ça fait 15, 20, 30, etc. ; le maximum, c'est jusqu'à la prochaine cliente » ; puis « tu peux le coder, faut juste faire attention que
     ça soit pas trop haut par rapport au pouce ») — maquette http://192.168.1.13:8792/pause-cadran-2012/ :
     « Combien de temps ? » devient un CADRAN qu'on tourne au pouce. Le bouton blanc suit le doigt exactement ; la durée saute de cran
     en cran (15, 20, 30, 45 min, 1 h, 1 h 15…) avec une vibration à chaque cran (vibreCran, apple.js) ; UN TOUR COMPLET = jusqu'à la
     prochaine cliente (ou un autre rendez-vous, ou la fermeture), on ne peut pas aller plus loin. Le cadran est en BAS de la fenêtre,
     juste au-dessus de « C'est bon », là où le pouce arrive. Remplace les 4 boutons 30 min / 1 h / 1 h 30 / 2 h (et le bouton
     « Jusqu'au prochain rdv », qui est le bout du tour). ---------- */
  const PASL = [15, 20, 30, 45, 60, 75, 90, 105, 120, 150, 180, 210, 240, 300, 360, 420, 480, 540, 600];
  const CR = 88, CX = 110, CIRC = 2 * Math.PI * CR;
  st.textContent += `
#E .feuille .pz-cad{position:relative;width:220px;height:220px;margin:6px auto 0;touch-action:none;-webkit-user-select:none;user-select:none;cursor:grab;outline:none}
#E .feuille .pz-cad.tenu{cursor:grabbing}
#E .feuille .pz-cad svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
#E .feuille .pz-piste{fill:none;stroke:color-mix(in srgb,var(--v-acc,#2F4C7A) 13%,#fff);stroke-width:20}
#E .feuille .pz-arc{fill:none;stroke:var(--v-acc,#2F4C7A);stroke-width:20;stroke-linecap:round}
#E .feuille .pz-cr{fill:#fff;opacity:.85}
#E .feuille .pz-bt{filter:drop-shadow(0 3px 6px rgba(28,43,75,.3))}
#E .feuille .pz-bt circle{transition:r .15s ease-out}
#E .feuille .pz-cad.tenu .pz-bt circle{r:18px}
#E .feuille .pz-mil{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;pointer-events:none;text-align:center}
#E .feuille .pz-val{font:700 36px/1 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;color:var(--n9-nuit,#1C2B4B);transition:transform .12s ease-out}
#E .feuille .pz-val.pop{transform:scale(1.07)}
#E .feuille .pz-de{margin-top:8px;max-width:140px;font-size:13.5px;line-height:1.3;color:var(--gris,#6B625C)}
#E .feuille .pz-de b{font-weight:500;color:var(--v-acc,#2F4C7A)}
html body #E#E .feuille .btn.pz-ok{display:block;width:100%;margin-top:14px!important;border-radius:999px!important}
@media (max-height:640px){#E .feuille .pz-cad{width:190px;height:190px}#E .feuille .pz-val{font-size:31px}#E .feuille .pz-lab{margin-top:10px}}
@media (prefers-reduced-motion:reduce){#E .feuille .pz-val,#E .feuille .pz-bt circle{transition:none}}`;
  /* jusqu'où peut aller la pause qui commence à s : le prochain rendez-vous de ce jour, sinon la fermeture.
     21/12 (Marie : « même si j'ai personne après, si je clique dessus je veux que ça propose une pause, quitte à ce que ce soit jusqu'à la
     fin de la journée ») : touchée APRÈS la fermeture (19 h pour un salon qui ferme à 18 h), elle va jusqu'à minuit (comme « Bloquer »),
     au lieu de « Pas la place : ce moment est déjà pris ». */
  /* 22/12 : un jour de repos habituel (pas d'horaires), le tour complet va jusqu'à la fermeture la plus tardive de sa semaine */
  const repos = j => { const h = PS.hor(j); return !(h && h.d && h.f); };
  const finJ = (j, s) => { const h = PS.hor(j), f = repos(j) ? PS.semaine()[1] : PS.mn(h.f); return f != null && f > s ? f : 1440; };
  const limite = (j, s, mini) => {   /* 25/12 : mini = au moins ce temps-là, même après la fermeture, s'il n'y a personne (rendez-vous perso) */
    const d0 = new Date(j); d0.setHours(0, 0, 0, 0); const k = d0.toDateString(), f1 = finJ(j, s), f0 = Math.min(1440, Math.max(f1, s + (mini || 0))), apresFerme = f0 === 1440;
    let fin = f0, qui = null;
    ((typeof S !== "undefined" && S.rdv) || []).forEach(r => { if (r.statut === "annule" || PS.verrou(r) || new Date(r.debut).toDateString() !== k) return;   /* 21/12 : « Fermé » ne prend pas la place */
      const a = (new Date(r.debut) - d0) / 6e4, b = (new Date(r.fin) - d0) / 6e4;
      if (a <= s && b > s) { fin = s; qui = r; } else if (a > s && a < fin) { fin = a; qui = r; } });
    const z = Math.max(0, fin - s);
    const nom = qui ? (qui.cliente_id ? esc(String(nomRdv(qui)).split(" ")[0]) : esc(String(qui.titre || "ton rendez-vous").split(" — ")[0])) : "";
    const hf = hm(fin).replace(/ /g, "\u00a0");   /* 21/12 : « 18 h » jamais coupé sur deux lignes */
    return { z, fin, txt: qui ? `jusqu’à <b>${nom}</b>, ${hf}` : apresFerme ? "jusqu’à la fin de la journée" : repos(j) || f0 > f1 ? `jusqu’à ${hf}` : `jusqu’à la fermeture, ${hf}`, qui };
  };
  let D = null;   /* le cadran ouvert : { pas[], ang[], i, a, L } */
  const cadranHTML = (nom, ok) => `<div class="pz-cad" role="slider" tabindex="0" aria-label="${nom || "Durée de ta pause"}">
      <svg viewBox="0 0 220 220" aria-hidden="true"><circle class="pz-piste" cx="${CX}" cy="${CX}" r="${CR}"/><circle class="pz-arc" cx="${CX}" cy="${CX}" r="${CR}" transform="rotate(-90 ${CX} ${CX})"/><g class="pz-crs"></g><g class="pz-bt"><circle cx="0" cy="0" r="16" fill="#fff"/></g></svg>
      <div class="pz-mil"><b class="pz-val"></b><span class="pz-de"></span></div></div>${ok === false ? "" : `
    <button class="btn pz-ok" data-pz-act="ok">C’est bon</button>`}`;
  const cad = () => E.querySelector(".feuille .pz-cad");
  const dessine = () => { const c = cad(); if (!c || !D) return;
    const a = Math.max(.01, Math.min(360, D.a)), r = (a - 90) * Math.PI / 180;
    c.querySelector(".pz-arc").setAttribute("stroke-dasharray", `${CIRC * a / 360} ${CIRC}`);
    c.querySelector(".pz-bt").setAttribute("transform", `translate(${CX + CR * Math.cos(r)} ${CX + CR * Math.sin(r)})`); };
  const ecrit = () => { const c = cad(); if (!c || !D) return; const z = D.pas[D.i];
    c.querySelector(".pz-val").textContent = duree(z);
    c.querySelector(".pz-de").innerHTML = F.libre ? F.libre(z) : z === D.L.z ? D.L.txt : `de ${hm(F.s)} à ${hm(F.s + z)}`;
    c.setAttribute("aria-valuetext", duree(z)); F.z = z; if (F.suit) F.suit(z); };
  const cran = i => { const p = cad() && cad().classList.contains("plein"); if (!D || (i === D.i && !p)) return; if (p) cad().classList.remove("plein"); D.i = i; ecrit();
    try { window.vibreCran && window.vibreCran(); } catch (_) {}
    const v = cad() && cad().querySelector(".pz-val"); if (v && !matchMedia("(prefers-reduced-motion:reduce)").matches) { v.classList.add("pop"); setTimeout(() => v.classList.remove("pop"), 110); } };
  /* après ouvre() : le cadran prend la place libre (z0 = la durée de départ) ; pas de place = pas de cadran, on le dit */
  const monteCadran = (z0, mini) => { const c = cad(); if (!c) return;
    const L = F.libre ? { z: Math.max(LIBRE, z0 || 0) } : limite(F.j, F.s, mini);
    if (L.z < 5) { D = null; c.nextElementSibling && c.nextElementSibling.remove(); c.outerHTML = `<div class="pz-note">Pas la place : ${L.qui && L.qui.cliente_id ? esc(String(nomRdv(L.qui)).split(" ")[0]) + " est là" : "ce moment est déjà pris"}.</div>`; return; }
    /* 20/12 (Marie : « tu peux mettre 5, 10, 15, 20, 25, 30 minutes, etc., jusqu'au truc ») : un cran toutes les 5 minutes, jusqu'à la cliente ;
       les petits points du cercle seulement à chaque demi-heure (sinon le cercle est plein de points) */
    const pas = []; for (let m = 5; m < L.z; m += 5) pas.push(m); pas.push(L.z);
    const ang = pas.map((_, i) => (i + 1) * 360 / pas.length);
    let i = 0; pas.forEach((m, k) => { if (Math.abs(m - (z0 || 60)) < Math.abs(pas[i] - (z0 || 60))) i = k; });
    D = { pas, ang, i, a: ang[i], L };
    c.querySelector(".pz-crs").innerHTML = ang.filter((_, k) => pas[k] % 30 === 0 && pas[k] !== L.z).map(a => { const r = (a - 90) * Math.PI / 180; return `<circle class="pz-cr" cx="${CX + CR * Math.cos(r)}" cy="${CX + CR * Math.sin(r)}" r="2.6"/>`; }).join("");
    ecrit(); dessine(); };
  const proche = a => { let b = 0; D.ang.forEach((x, k) => { if (Math.abs(x - a) < Math.abs(D.ang[b] - a)) b = k; }); return b; };
  const angleDe = (c, x, y) => { const r = c.getBoundingClientRect(); let a = Math.atan2(x - (r.left + r.width / 2), -(y - (r.top + r.height / 2))) * 180 / Math.PI; return a < 0 ? a + 360 : a; };
  let T = null;   /* le pouce sur le cadran */
  document.addEventListener("pointerdown", e => { const c = e.target.closest && e.target.closest(".feuille .pz-cad"); if (!c || !D) return;
    e.stopPropagation(); try { c.setPointerCapture(e.pointerId); } catch (_) {} c.classList.add("tenu");
    const w = document.activeElement; if (w && w.tagName === "INPUT") w.blur();   /* 25/12 : « C'est quoi ? » était en train de s'écrire : le clavier se ferme */
    let a = angleDe(c, e.clientX, e.clientY); if (D.a > 300 && a < 60) a = 360;   /* déjà au bout : on reste au bout */
    T = { id: e.pointerId, last: a }; D.a = Math.max(D.ang[0], Math.min(360, a)); cran(proche(D.a)); dessine(); }, true);
  document.addEventListener("pointermove", e => { if (!T || e.pointerId !== T.id || !D) return; const c = cad(); if (!c) return;
    const a = angleDe(c, e.clientX, e.clientY); let d = a - T.last; if (d > 180) d -= 360; if (d < -180) d += 360; T.last = a;
    D.a = Math.max(D.ang[0], Math.min(360, D.a + d)); cran(proche(D.a)); dessine(); e.preventDefault(); }, { capture: true, passive: false });
  const lacheC = e => { if (!T || (e && e.pointerId !== T.id)) return; T = null; const c = cad(); if (c) c.classList.remove("tenu"); if (!D) return;
    const de = D.a, vers = D.ang[D.i], t0 = performance.now(), dur = matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : 220;
    (function f(t) { if (!D) return; const k = dur ? Math.min(1, (t - t0) / dur) : 1; D.a = de + (vers - de) * (1 - Math.pow(1 - k, 3)); dessine(); if (k < 1) requestAnimationFrame(f); })(t0); };
  document.addEventListener("pointerup", lacheC, true); document.addEventListener("pointercancel", lacheC, true);
  document.addEventListener("keydown", e => { if (!D || !e.target.closest || !e.target.closest(".pz-cad")) return;
    const s = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (!s) return; e.preventDefault();
    cran(Math.max(0, Math.min(D.pas.length - 1, D.i + s))); D.a = D.ang[D.i]; dessine(); });

  /* 25/12 (Marie : « bloquer un créneau […] faudrait que ça fasse le même rond de pause, c'est stylé ») : le même cadran dans « Rendez-vous perso »
     (tuile « Bloquer », nouveau-rdv.js). Sans « C'est bon » : le bouton de la fiche suit, « suit(z) » est appelé à chaque cran.
     place(j, s) = combien de minutes libres à partir de s (0 = pas de place, la fiche garde ses boutons) et s'il y a quelqu'un après. */
  const PERSO = 120, LIBRE = 240;   /* LIBRE (25/12) : l'heure n'est pas encore choisie, un tour = 4 h */
  PS.cadran = {
    place: (j, s) => { const L = limite(j, s, PERSO); return { z: L.z, apres: !!L.qui }; },
    html: () => cadranHTML("Combien de temps", false),
    monte: (j, s, z0, suit) => { j = new Date(j); j.setHours(0, 0, 0, 0); F = { j, s, z: null, mode: "perso", suit: null }; monteCadran(z0, PERSO); F.suit = suit; return F.z; },
    /* 25/12 (Marie : « la nouveauté dans perso n'a pas été mise ») : par le « + », le jour et l'heure viennent après ; dit(z) = la petite ligne du milieu */
    libre: (z0, suit, dit) => { F = { j: null, s: null, z: null, mode: "perso", suit: null, libre: dit }; monteCadran(z0); F.suit = suit; return F.z; },
    /* « Jusqu'au soir » / « Toute la journée » : le tour est plein, le milieu le dit ; retoucher le cadran repart d'où elle était */
    plein: (titre, dessous) => { const c = cad(); if (!c || !D) return; c.classList.add("plein"); D.a = 360; dessine(); c.querySelector(".pz-val").textContent = titre; c.querySelector(".pz-de").textContent = dessous; c.setAttribute("aria-valuetext", titre); }
  };

  /* toucher la pause : « Ta pause » */
  PS.feuillePause = j => { j = new Date(j); j.setHours(0, 0, 0, 0);
    const h = PS.hor(j), R = PS.occ(j), p = PS.place(h, j, R, PS.score1h(h, R, j)); if (!p) return;
    F = { j, s: p[0], z: p[1] - p[0], mode: "modif" };
    ouvre(`<h3 class="s5-date">Ta pause</h3><div class="pz-sous">${jourTxt(j)}, de ${hm(p[0])} à ${hm(p[1])}</div>
      <div class="pz-lab">Tourne avec ton pouce</div>${cadranHTML()}
      <button class="btn clair pz-enlever" data-pz-act="enlever">Enlever ma pause</button>
      <div class="pz-note">Seulement ce jour-là. Pour la déplacer, fais-la glisser.</div>`);
    monteCadran(p[1] - p[0]); };
  /* « Prendre comme pause » à l'heure m : on choisit combien de temps */
  /* 24/12 (Marie : « Oui, fabrique-la ») : dans un PETIT trou entre deux rendez-vous (15 min à 1 h 30), « Pause » remplit tout le trou, sans cadran ;
     elle vise le trou, pas une heure. Plus grand trou, ou personne avant / après : le cadran. Elle a choisi une autre heure dans les 4 boutons
     (direct = false, suite.js) : le cadran aussi. Pour raccourcir : toucher la pause (« Ta pause »). */
  const PETIT = 90;
  PS.petitTrou = (j, m) => { const R = PS.occ(j); if (R.some(([a, b]) => a <= m && b > m)) return null;
    const a = Math.max(-1, ...R.map(x => x[1]).filter(x => x <= m)), b = Math.min(1e4, ...R.map(x => x[0]).filter(x => x > m));
    return a >= 0 && b <= 1440 && b - a >= 15 && b - a <= PETIT ? [a, b] : null; };
  PS.feuillePrendre = (j, m, direct) => { j = new Date(j); j.setHours(0, 0, 0, 0); const g = PS.regle(PS.hor(j));
    const T = direct ? PS.petitTrou(j, m) : null, avant = PS.fixe(j);
    if (T && PS.pose(j, T[0], T[1] - T[0])) { ferme(); rendu(); dit(`Ta pause${avant != null && avant !== T[0] ? " est déplacée" : ""} : ${hm(T[0])} – ${hm(T[1])} ✓`); return; }
    F = { j, s: m, z: null, mode: "prendre" };
    ouvre(`<h3 class="s5-date">Ta pause</h3><div class="pz-sous">${jourTxt(j)}, à partir de ${hm(m)}</div>
      <div class="pz-lab">Tourne avec ton pouce</div>${cadranHTML()}
      <div class="pz-note">Seulement ce jour-là.</div>`);
    monteCadran(g ? g.z : 60); };
  /* poser une durée : au même début si c'est libre ; en modif, sinon à la place libre la plus proche */
  const choisit = (b, z) => { const { j, mode } = F, h = PS.hor(j), R = PS.occ(j), ouv = PS.mn(h && h.d) ?? 0, fer = finJ(j, F.s);   /* 21/12 : après la fermeture, jusqu'à minuit */
    let s = Math.max(ouv, Math.min(F.s, fer - z));
    const non = msg => { b.classList.remove("pz-non"); void b.offsetWidth; b.classList.add("pz-non"); dit(msg); };
    if (PS.touche(s, z, R)) {
      const r = PS.gene(j, s, z), qui = r && r.cliente_id ? esc(String(nomRdv(r)).split(" ")[0]) : "Ton rendez-vous";
      if (mode === "prendre") { const a = r ? (new Date(r.debut) - j) / 6e4 : 0; return non(r && a > s ? `Pas la place pour ${duree(z)} : ${qui} arrive à ${hm(a)}` : `Pas la place : ${qui} est là`); }
      const L = []; for (let t = Math.ceil(ouv / 15) * 15; t + z <= fer; t += 15) if (!PS.touche(t, z, R)) L.push(t);
      if (!L.length) return non(`Pas la place pour ${duree(z)} ce jour-là`);
      s = L.reduce((x, t) => Math.abs(t - F.s) < Math.abs(x - F.s) ? t : x, L[0]);
    }
    if (!PS.pose(j, s, z)) return dit("Oups, ta pause n’a pas changé. Réessaie.");
    ferme(); rendu(); dit(`Ta pause : ${hm(s)} – ${hm(s + z)} ✓`); };
  document.addEventListener("click", e => { const t = e.target; if (!t.closest || !F) return;
    const d = t.closest("[data-pz-d]"), a = t.closest("[data-pz-act]"); if (!d && !a) return;
    e.stopPropagation(); e.preventDefault();
    if (d) return choisit(d, +d.dataset.pzD);
    if (a.dataset.pzAct === "ok") { if (F.z) choisit(a, F.z); return; }   /* 20/12 : « C'est bon » sous le cadran */
    const h = PS.hor(F.j);   /* « pas de pause » si elle a une pause tous les jours ; sinon on efface simplement celle du jour */
    if (!PS.pose(F.j, PS.regle(h) ? "non" : null)) return;
    const j = F.j; ferme(); rendu(); dit(`Pas de pause ${jourTxt(j).split(" ")[0].toLowerCase()} ✓`); }, true);
  /* toucher (sans glisser) la bande : la fenêtre « Ta pause », plus « Nouveau rendez-vous ».
     Sur window et avant agenda-vues.js (chargé après) : c'est lui qui ouvre sinon la fenêtre de l'heure. */
  addEventListener("click", e => { const t = e.target; if (!t.closest) return;
    const b = t.closest(".vue.on .v-pause.ps-gl, .vue.on .av-pz.pz-gl"); if (!b) return;
    e.stopImmediatePropagation(); e.preventDefault();
    if (Date.now() - (PS.glisseA || 0) < 450) return;   /* la fin d'un glissé */
    const col = b.closest(".av-col"); PS.feuillePause(col ? new Date(col.dataset.avJ) : S.jour); }, true);
})();
