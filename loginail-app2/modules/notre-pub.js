/* ===== 24/12 (D517, Marie : « avec Loginail […] on fait notre propre pub », « une par semaine », « elle a déjà l'application […] par rapport à Loginail Plus uniquement »,
   « pour la première, c'est la numéro 1 […] faut que ce soit un dimanche ») : NOTRE PUB POUR LOGINAIL PLUS, dans l'Accueil =====
   Une grande image, une phrase, un bouton qui ouvre « Passe à Loginail Plus » (pro.js). Chaque pub vend UNE chose de Loginail Plus, jamais ce qui est gratuit.
   QUAND (25/12, Marie : « la pub du chien dimanche […] la deuxième le mercredi […] l'autre le vendredi […] la pince le lundi […] et après, le vendredi de longtemps après » ; avant : une par semaine) :
     le chien DIMANCHE, le premier après l'inscription (inscrite un dimanche = celui d'après), la statue MERCREDI, le lapin VENDREDI, la pince LUNDI ; puis plus rien jusqu'à « N'appuie pas. », le VENDREDI
     de la semaine d'après (secret(), plus bas), puis les deux dernières le dimanche, une par semaine. Elle n'a pas ouvert l'appli ce jour-là : la pub revient le même jour la semaine suivante.
     Le chien raté deux dimanches : les autres commencent sans lui. Jamais deux jours de suite. Toute la journée ; la croix la range ; chacune une seule fois.
     Pour en ajouter : une ligne dans PUBS (j = le jour, 0 dimanche ; apres = combien de jours après la dernière vue) + l'image (1083 × 1200) dans loginail-app2/pub/.
   JAMAIS : si elle a Loginail Plus, ou si on n'a pas pu lire son abonnement (réseau). La statue (« ton site est encore en brouillon ») seulement si elle a un site en brouillon.
   UNE SEULE CARTE : la fête du site en ligne passe d'abord ; la 1re semaine, ses premiers pas, le tour et « N'appuie pas » aussi. Après, ils laissent leur place ce jour-là, et la question des tarifs de janvier aussi (elle dure 2 semaines : elle aurait caché le chien du 27 décembre).
   Rangé par compte (user_metadata.pub_loginail) et sur ce téléphone : d = le dernier jour où elle en a vu une, v = lesquelles, x = croix. Chargé APRÈS site-a-toi.js et ta-story.js.
   L'appli iPhone rassemble tous les fichiers en un seul : pas de document.currentScript ici, l'adresse des images part de la page. */
(function () {
  "use strict";
  if (typeof E === "undefined" || !E || typeof VUES === "undefined" || typeof S === "undefined") return;
  const IMG = "loginail-app2/pub/", doux = matchMedia("(prefers-reduced-motion: reduce)");
  const DEPART = new Date(2026, 11, 24);   /* personne n'est en retard : pour un compte plus vieux, on compte à partir de ce jour-là */
  const brouillon = () => !!(S.site && !S.site.en_ligne);
  /* n = l'image et son nom dans le compte (ne jamais le changer) ; cl = blanc (texte blanc), bas (phrase en bas) */
  const PUBS = [
    { n: "chien", cl: "blanc", t: "Loginail Plus ?<br>Le dimanche, c’est<br>brunch et réservations<br>en ligne.", b: "Ouvrir mes réservations", j: 0 },
    { n: "papier", cl: "", t: "Ton site est encore<br>en brouillon ? On n’ose<br>même pas regarder.", b: "Mettre mon site en ligne", j: 3, si: brouillon },
    { n: "lapin", cl: "", t: "Loginail Plus ?<br>Tu ne verras plus<br>les lapins.", b: "Demander un acompte", j: 5 },
    { n: "grue", cl: "blanc", t: "Loginail Plus ?<br>Tu tombes sur 0 %<br>de commission.<br>À tous les coups.", b: "Ouvrir mes réservations", j: 1 },
    { n: "marbre", cl: "blanc bas", t: "Elle annule ?<br>Tu restes de marbre.", b: "Demander un acompte", j: 0, apres: 17 },
    { n: "vieux", cl: "", t: "Loginail Plus ?<br>Tes rappels SMS ne se<br>tapent plus à la main.", b: "Envoyer mes rappels", j: 0, apres: 7 }];
  /* le salon d'essai ne la montre jamais, sauf ?pub (la 1re) ou ?pub=4 (la 4e), pour l'essayer */
  const ESSAI = () => { if (!window.SB_DEMO) return 0; const m = /[?&]pub(?:=(\d+))?(?:&|$)/.exec(location.search); return m ? Math.max(1, Math.min(PUBS.length, +m[1] || 1)) : 0; };

  /* ---------- quand ---------- */
  const minuit = d => new Date(d.getFullYear(), d.getMonth(), d.getDate()), jourX = d => d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  const ecart = (a, b) => Math.round((minuit(a) - minuit(b)) / 864e5), auj = () => jourX(new Date());
  const depuis = j => { const [a, m, d] = String(j).split("-").map(Number); return ecart(new Date(), new Date(a, m - 1, d)); };
  const uid = () => (S.user && S.user.id) || "", cle = () => "loginail-pub-" + uid(), memoire = {};
  const lit = () => { let o = null; if (!window.SB_DEMO) try { o = JSON.parse(localStorage.getItem(cle()) || "null"); } catch (e) {} const c = S.user && S.user.user_metadata && S.user.user_metadata.pub_loginail;
    return [memoire[uid()], o, window.SB_DEMO ? null : c].filter(x => x && x.d && Array.isArray(x.v) && x.v.length).sort((a, b) => b.v.length - a.v.length || (b.x || 0) - (a.x || 0))[0] || { d: "", v: [] }; };
  const note = o => { memoire[uid()] = o; if (window.SB_DEMO || !S.user) return; try { localStorage.setItem(cle(), JSON.stringify(o)); } catch (e) {}
    S.user.user_metadata = Object.assign({}, S.user.user_metadata, { pub_loginail: o }); try { sb.auth.updateUser({ data: { pub_loginail: o } }).then(() => {}, () => {}); } catch (e) {} };
  const gratuite = () => { const L = window.LP_PRO; try { return !!(L && L.sait && L.sait() && !L.est()); } catch (e) { return false; } };
  const arrivee = () => { const c = S.user && S.user.created_at, d = c && new Date(c); return d && !isNaN(d) ? d : null; };
  /* la pub du jour : { p, croix } (croix = elle l'a rangée aujourd'hui), ou null */
  const duJour = () => {
    if (!uid() || S.poFete || !gratuite()) return null; try { if (window.__visite && window.__visite.ouverte()) return null; } catch (e) {}
    const o = lit(); if (o.d === auj()) { const p = PUBS.find(x => x.n === o.v[o.v.length - 1]); return p ? { p, croix: !!o.x } : null; }
    if (window.SB_DEMO) return ESSAI() ? { p: PUBS[ESSAI() - 1] } : null;
    const a = arrivee(); if (!a) return null; const t = new Date(), deb = minuit(a > DEPART ? a : DEPART), n = ecart(t, deb), premier = 7 - deb.getDay();   /* premier = dans combien de jours tombe son premier dimanche (1 à 7) */
    if (n < premier) return null;
    const reste = PUBS.filter(p => !o.v.includes(p.n) && (!p.si || p.si())), e = o.d ? depuis(o.d) : 99, debut = reste.some(p => !p.apres);
    if (e >= 0 && e < 2) return null;   /* jamais deux jours de suite */
    if (!o.d && n <= premier + 7 && t.getDay() !== 0) return null;   /* la 1re, c'est le chien : on lui laisse deux dimanches */
    const p = reste.find(x => x.j === t.getDay() && (!x.apres || (!debut && x === reste[0] && (e >= x.apres || e < 0)))); return p ? { p } : null; };

  /* « N'appuie pas. » (ta-story.js), le jour où elle a le droit de passer : un VENDREDI, au moins 10 jours après la dernière des 4 premières pubs, et une semaine au moins après la création de son site.
     Pas de pub pour elle (Loginail Plus, abonnement pas lu) ou des pubs ratées : au bout de 33 jours. Revient chaque vendredi tant qu'elle n'a pas appuyé. Salon d'essai : ?secret. */
  const secret = () => { const T = window.__taStory; if (!uid() || !brouillon() || !T || T.vue("b")) return false; if (window.SB_DEMO) return /[?&]secret(?:&|$)/.test(location.search);
    const cree = depuis(T.debut()), t = new Date(), o = lit(), e = o.d ? depuis(o.d) : 99, a = arrivee(); if (t.getDay() !== 5 || cree < 7 || (e >= 0 && e < 2)) return false;
    return (o.v.includes("grue") && (e >= 10 || o.v.includes("marbre"))) || (!!a && ecart(t, a > DEPART ? a : DEPART) >= 33); };

  /* ---------- la carte ---------- */
  const CROIX = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const carte = p => `<section class="lpub ${p.cl}" data-cle="lpub|${uid()}|${p.n}" data-lpub="${p.n}" aria-label="Loginail Plus"><img src="${IMG}${p.n}.webp" alt="" draggable="false"><b class="lpub-t">${p.t}</b><button type="button" class="lpub-b" data-pro-ouvre>${p.b}</button><button type="button" class="lpub-x" aria-label="Cacher">${CROIX}</button></section>`;
  /* elle l'a vraiment sous les yeux : c'est noté */
  const vue = () => { const c = !document.hidden && E.querySelector('.vue.on[data-p="acc"]>.lpub'); if (!c) return; const o = lit(); if (o.d !== auj()) note({ d: auj(), v: o.v.concat(c.dataset.lpub) }); };

  const TOUJOURS = ".po-fete", DEBUT = '[data-pp-carte],[data-ls-carte="tour"],.ts-secret', PETITES = '.tj-c,.sv-acc,.ts-petite,[data-ls-carte="site"]';
  const pose = () => { if (pose.fait || !VUES.acc) return; pose.fait = true; const acc0 = VUES.acc;
    VUES.acc = () => { const h = acc0(), j = duJour(); if (!j || !h || h.indexOf("v-haut-acc") < 0) return h;
      try { const t = document.createElement("template"); t.innerHTML = h; const a = t.content.querySelector(".v-haut-acc"), c = arrivee(), semaine1 = !!c && ecart(new Date(), c) < 7;
        if (!a || t.content.querySelector(semaine1 ? TOUJOURS + "," + DEBUT : TOUJOURS)) return h;
        t.content.querySelectorAll(DEBUT + "," + PETITES).forEach(x => x.remove()); if (!j.croix) { a.insertAdjacentHTML("afterend", carte(j.p)); setTimeout(vue, 600); } return t.innerHTML; } catch (x) { console.error(x); return h; } };
    try { if (E.querySelector('.vue.on[data-p="acc"]') && duJour() && typeof rendu === "function") rendu(); } catch (e) {} };
  /* après toutes les autres cartes de l'Accueil (site-a-toi.js se pose de la même façon, juste avant) */
  if (window.__dcl || document.readyState === "complete") setTimeout(pose, 0); else document.addEventListener("DOMContentLoaded", () => setTimeout(pose, 0));
  /* l'appli était restée ouverte et le jour a changé : à son retour, l'Accueil se met à jour */
  document.addEventListener("visibilitychange", () => { try { if (document.hidden || S.onglet !== "acc" || E.classList.contains("fe")) return; const v = E.querySelector('.vue.on[data-p="acc"]'); if (!v || !v.querySelector(".v-haut-acc")) return;
    const c = v.querySelector(":scope>.lpub"), j = duJour(); if ((c ? c.dataset.lpub : "") !== (j && !j.croix ? j.p.n : "")) rendu(); else if (c) vue(); } catch (e) { console.error(e); } });
  /* l'Accueil se redessine souvent : la carte reste dans la page si elle n'a pas changé (sinon l'image clignoterait) */
  const gb0 = window.__gardeBloc;
  window.__gardeBloc = (v, h) => { try {
    if (v && v.dataset.p === "acc" && h) { const vieux = [...v.children].find(x => x.classList.contains("lpub")); if (vieux) { const t = document.createElement("template"); t.innerHTML = h; const neuf = [...t.content.children].find(x => x.classList.contains("lpub"));
      if (neuf && neuf.dataset.cle === vieux.dataset.cle) { const avant = [], apres = []; let vu = false; [...t.content.childNodes].forEach(n => { if (n === neuf) vu = true; else (vu ? apres : avant).push(n); });
        [...v.childNodes].forEach(n => { if (n !== vieux) n.remove(); }); vieux.before(...avant); vieux.after(...apres); return true; } } }
  } catch (e) { console.error(e); } return gb0 ? gb0(v, h) : false; };

  /* ---------- la croix : la carte se replie ---------- */
  E.addEventListener("click", e => { const b = e.target.closest && e.target.closest(".lpub-x"); if (!b) return; e.stopPropagation(); e.preventDefault(); const c = b.closest(".lpub"), o = lit();
    note({ d: auj(), v: o.d === auj() ? o.v : o.v.concat(c.dataset.lpub), x: 1 });
    const apres = () => { rendu(); if (c.isConnected) c.remove(); }; if (doux.matches || !c.animate) return apres(); c.style.pointerEvents = "none"; const s = getComputedStyle(c);
    c.animate([{ height: c.offsetHeight + "px", opacity: 1, marginTop: s.marginTop, marginBottom: s.marginBottom }, { opacity: 0, offset: .45 }, { height: "0px", opacity: 0, marginTop: "0px", marginBottom: "0px" }], { duration: 300, easing: "cubic-bezier(.23,1,.32,1)", fill: "forwards" }).onfinish = apres; });

  /* le bouton couvre toute la carte (toucher l'image ouvre aussi), la croix reste au-dessus */
  const st = document.createElement("style"); st.textContent = `
html #E .lpub{position:relative;box-sizing:border-box;height:400px;margin:14px 0 6px;padding:0;border-radius:32px;overflow:hidden;isolation:isolate;color:#1C2B4B;text-align:left;background:#C8E6FC;box-shadow:0 14px 26px -16px rgba(20,24,50,.45)}
#E .lpub>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2;pointer-events:none;-webkit-user-select:none;user-select:none}
#E .lpub.blanc::before{content:"";position:absolute;inset:0 0 45%;z-index:-1;pointer-events:none;background:linear-gradient(rgba(14,26,52,.6),rgba(14,26,52,.38) 55%,transparent)}
#E .lpub.bas::before{inset:46% 0 0;background:linear-gradient(transparent,rgba(12,22,46,.66) 52%,rgba(12,22,46,.8))}
html #E .lpub .lpub-t{display:block;position:absolute;left:20px;top:15px;margin:0;font:700 24px/1.06 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;color:#1C2B4B;text-align:left;text-transform:none;white-space:nowrap;pointer-events:none}
html #E .lpub.blanc .lpub-t{color:#fff}html #E .lpub.bas .lpub-t{top:auto;bottom:74px}
html #E .lpub .lpub-b{all:unset;box-sizing:border-box;position:absolute;left:16px;bottom:16px;height:44px;padding:0 20px;border-radius:22px;background:#fff;color:#1C2B4B;font:500 16px/44px Jost,sans-serif;white-space:nowrap;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s ease-out}html #E .lpub .lpub-b:active{transform:scale(.97)}
#E .lpub .lpub-b::after{content:"";position:absolute;left:-16px;bottom:-16px;width:100vw;height:400px}
html #E .lpub .lpub-x{all:unset;background:none;position:absolute;right:2px;top:2px;z-index:9;width:44px;height:44px;display:grid;place-items:center;color:#1C2B4B;cursor:pointer;-webkit-tap-highlight-color:transparent}html #E .lpub .lpub-x::before{content:"";position:absolute;inset:8px;z-index:-1;border-radius:50%;background:rgba(255,255,255,.86)}
html #E .lpub :is(.lpub-x,.lpub-b):focus-visible{outline:3px solid #8CC8F5;outline-offset:3px}
@media (max-width:360px){html #E .lpub .lpub-t{font-size:18px}}
@media (prefers-reduced-motion:reduce){html #E .lpub .lpub-b{transition:none}}`; document.head.appendChild(st);
  window.__notrePub = { duJour, secret, lit, PUBS };   /* pour les essais */
})();
