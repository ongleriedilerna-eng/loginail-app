/* ===== 11/12 (D263, Marie : « un endroit dans Réglages où il y a marqué historique […] elle peut supprimer son historique quand elle veut »,
   « ça s'efface au bout de 6 mois », « j'aime bien l'idée ») =====
   Pourquoi : le 11/12, Marie a déplacé un rendez-vous sans le vouloir (11 h 30 → 12 h 30) et l'appli ne gardait pas l'ancienne heure.
   Maquette qui fait foi : maquettes/historique-rdv-1112/histo-maquette.js.
   1) Réglages › Mon activité › « Historique » (la ligne est posée par v9-ecrans.js, data-hi="ouvre") : tous les changements de rendez-vous
      (déplacé, remis, annulé, prix changé, supprimé ; par toi ou par la cliente en ligne), rangés par jour, le plus récent en haut ;
      « Remettre à 11 h 30 » sous le dernier changement d'un rendez-vous s'il a été déplacé ; « Effacer l'historique » avec une question avant.
      Les lignes viennent du SERVEUR : table rdv_historique, remplie par un déclencheur sur rendez_vous (serveur/sql/56-historique-rdv.sql),
      effacée toute seule après 6 mois. Dans le salon d'essai, demo-salon.js fait la même chose en mémoire.
   2) Juste après un déplacement fait par la pro (Déplacer, glisser en Jour ou en Semaine, Mes dispos) : un bandeau en bas, au-dessus de la barre,
      « Déplacé à 12 h 30 » + « Annuler », 3 secondes, et il part dès qu'elle touche ailleurs (18/12, Marie : « il reste trop longtemps », « genre 2 secondes et demie, 3 secondes » ; 16/12 : 10 s, avant 6 s) (window.hiDeplace, appelé à la place des anciens petits messages « Décalé à … ✓ »). */
(function () {
  const p2 = n => String(n).padStart(2, "0");
  const JRS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const MS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const NB = " ";   /* espaces insécables : « 9 h », « samedi 12 », « à 9 h » ne se coupent jamais */
  const heure = d => d.getHours() + NB + "h" + (d.getMinutes() ? NB + p2(d.getMinutes()) : "");
  const memeJour = (a, b) => a.toDateString() === b.toDateString();
  const jourCourt = (d, avecMois) => JRS[d.getDay()] + NB + d.getDate() + (avecMois ? NB + MS[d.getMonth()] : "");
  const jourLong = d => JRS[d.getDay()] + " " + d.getDate() + NB + MS[d.getMonth()];
  const Maj = t => t.replace(/^./, c => c.toUpperCase());
  const ec = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const prix = n => typeof euros === "function" ? euros(Number(n)).replace(" €", NB + "€") : Number(n) + NB + "€";
  const RM = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* « à 11 h 30 » (même jour) ou « au samedi 12 à 9 h » : là où on remet le rendez-vous */
  const versOu = (de, a) => memeJour(de, a) ? "à " + heure(de) : "au " + jourCourt(de, false) + " à " + heure(de);
  function trajet(de, a) {
    if (memeJour(de, a)) return "de " + heure(de) + " à " + heure(a);
    const m = de.getMonth() !== a.getMonth();
    return "du " + jourCourt(de, m) + NB + "à" + NB + heure(de) + " au " + jourCourt(a, m) + NB + "à" + NB + heure(a);
  }

  /* 12/12 (Marie : « la pilule bleue alors que mon application est rose ») : le bandeau « Déplacé à … » et ses boutons
     suivent la couleur de l'appli (--v-acc), plus de bleu fixe */
  const st = document.createElement("style");
  st.textContent = `
.hi-band{position:absolute;left:50%;z-index:9999;display:flex;align-items:center;gap:14px;max-width:calc(100% - 32px);box-sizing:border-box;
  padding:6px 6px 6px 18px;border-radius:999px;background:var(--v-acc,#B5475E);color:#fff;font:500 15px/1.3 Jost,system-ui,sans-serif;
  box-shadow:0 10px 30px rgba(20,25,40,.18),0 2px 6px rgba(20,25,40,.1);transform:translate(-50%,12px) scale(.96);opacity:0;
  transition:transform .34s cubic-bezier(.22,1,.36,1),opacity .2s ease,translate .42s cubic-bezier(.2,.8,.2,1);pointer-events:none;white-space:nowrap}
.hi-band.on{transform:translate(-50%,0) scale(1);opacity:1;pointer-events:auto}
/* la barre du bas rapetisse quand on fait défiler (barre-insta.js : 62 px, scale(.84) translateY(4px), posée sur son bord du bas) :
   son haut descend de 62 × 0,16 + 4 × 0,84 = 13,28 px ; le bandeau descend pareil, il reste 12 px au-dessus */
#E.bas-petit:not(.fe) .hi-band{translate:0 13.28px}
.hi-band span{overflow:hidden;text-overflow:ellipsis}
.hi-band button{flex:none;min-height:40px;padding:0 18px;border:0;border-radius:999px;background:color-mix(in srgb,var(--v-acc,#B5475E) 16%,#fff);color:var(--v-fonce,#1C2B4B);font:600 15px Jost,system-ui,sans-serif;
  cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
.hi-band button:active{transform:scale(.95)}
.hi-page{text-align:left}
.hi-jour{margin:22px 0 8px 16px;font:500 14px Jost,system-ui,sans-serif;color:var(--n9-gris,#6E7A8E)}
.hi-jour:first-child{margin-top:14px}
.hi-liste{margin:0;padding:0;list-style:none;background:#fff;border-radius:16px;overflow:hidden}
.hi-liste li{padding:12px 16px;border-top:1px solid #EDF1F5}
.hi-liste li:first-child{border-top:0}
.hi-l1{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.hi-l1 b{min-width:0;overflow-wrap:anywhere;font:500 16px/1.3 Jost,system-ui,sans-serif;color:var(--n9-nuit,#1C2B4B)}
.hi-l1 span{flex:none;font:400 14px Jost,system-ui,sans-serif;color:var(--n9-gris,#6E7A8E)}
.hi-quoi{margin-top:3px;font:400 15px/1.35 Jost,system-ui,sans-serif;color:var(--n9-nuit,#1C2B4B)}
.hi-liste small{display:block;margin-top:2px;font:400 14px/1.35 Jost,system-ui,sans-serif;color:var(--n9-gris,#6E7A8E)}
.hi-liste button{margin:10px 0 2px;min-height:36px;padding:0 16px;border:0;border-radius:999px;background:color-mix(in srgb,var(--v-acc,#B5475E) 10%,#fff);color:var(--v-fonce,#1C2B4B);font:500 15px Jost,system-ui,sans-serif;
  cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
.hi-liste button:active,.hi-eff:active,.hi-conf button:active{transform:scale(.96)}
.hi-6m{margin:22px 16px 6px;text-align:center;font:400 14px/1.4 Jost,system-ui,sans-serif;color:var(--n9-gris,#6E7A8E)}
.hi-eff{display:block;margin:6px auto 6px;min-height:44px;padding:0 18px;border:0;background:none;color:#C0392B;font:500 16px Jost,system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
/* 20/12 (Marie : « en haut, il y ait déjà écrit effacer l'historique […] elle n'a pas à aller tout en bas ») : une pilule rouge sous le titre */
.hi-page>.hi-haut{position:relative;display:block;margin:10px 0 0;min-height:28px;padding:0 12px;border-radius:999px;background:color-mix(in srgb,#C0392B 9%,#fff);font-size:13px;line-height:28px}
/* 21/12 (Marie : « on a pas plus petit ? ») : pilule de 28 px, mais le doigt garde une zone de 44 px (invisible) */
.hi-page>.hi-haut::after{content:"";position:absolute;inset:-8px -4px}
.hi-page>.hi-haut+.hi-jour,.hi-page>.hi-conf+.hi-jour{margin-top:18px}
.hi-page>.hi-conf{margin-top:12px}
.hi-conf{margin:22px 0 6px;padding:18px 16px 16px;background:#fff;border-radius:16px;text-align:center;animation:hi-conf .28s cubic-bezier(.22,1,.36,1)}
@keyframes hi-conf{from{opacity:0;transform:scale(.97)}}
.hi-conf b{display:block;font:600 17px/1.3 Jost,system-ui,sans-serif;color:var(--n9-nuit,#1C2B4B)}
.hi-conf p{margin:6px 0 16px;font:400 15px/1.4 Jost,system-ui,sans-serif;color:var(--n9-gris,#6E7A8E)}
.hi-conf button{display:block;width:100%;min-height:48px;margin-top:8px;border:0;border-radius:999px;font:500 16px Jost,system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
.hi-conf .oui{background:#C0392B;color:#fff}
.hi-conf .non{background:color-mix(in srgb,var(--v-acc,#B5475E) 10%,#fff);color:var(--v-fonce,#1C2B4B)}
.hi-vide{margin:40px 16px;text-align:center;font:400 15px/1.45 Jost,system-ui,sans-serif;color:var(--n9-gris,#6E7A8E)}
.hi-vide b{display:block;margin-bottom:4px;font:500 17px Jost,system-ui,sans-serif;color:var(--n9-nuit,#1C2B4B)}
.hi-attend{min-height:120px}
@media (prefers-reduced-motion:reduce){.hi-band{transform:translate(-50%,0);transition:opacity .2s ease}.hi-conf{animation:none}}`;
  document.head.appendChild(st);

  /* ---------- remettre un rendez-vous à son ancienne place (« Annuler » du bandeau, « Remettre » de la page) ---------- */
  async function remet(id, ancien) {
    const deb = new Date(ancien);
    /* 17/12 : « Annuler » touché avant que le déplacement soit enregistré (il part derrière, app2.js deplaceVite) : on attend sa réponse,
       sinon il arriverait APRÈS et redéplacerait le rendez-vous ; s'il a raté, le rendez-vous est déjà revenu tout seul */
    if (window.__attendDeplace && await window.__attendDeplace(id)) return null;
    const { data: r, error: e0 } = await sb.from("rendez_vous").select("id,debut,fin,statut").eq("id", id).maybeSingle();
    if (e0) { dit("Pas de réseau : réessaie dans un instant"); return null; }
    if (!r || r.statut === "annule") { dit("Ce rendez-vous n’est plus là"); return null; }
    const fin = new Date(+deb + (new Date(r.fin) - new Date(r.debut)));
    const { data: autres, error: e1 } = await sb.from("rendez_vous").select("id,debut,fin,statut,titre,cliente_id").lt("debut", fin.toISOString()).gt("fin", deb.toISOString()); /* 21/12 (Marie : « je la déplace à 19h40, j'arrive pas ») : le verrou « 🔒 Complet » (maximum de clientes, 0 h → 24 h) ne ferme que le site : il ne gêne jamais un déplacement */
    if (e1 || !autres) { dit("Pas de réseau : réessaie dans un instant"); return null; }
    if (autres.some(x => x.id !== id && x.statut !== "annule" && !(!x.cliente_id && /^(Fermé|🔒)/.test(x.titre || "")) /* 23/12 : ni un jour fermé */ && new Date(x.debut) < fin && new Date(x.fin) > deb)) { dit("Ce créneau est déjà pris"); return null; }
    const { error } = await sb.from("rendez_vous").update({ debut: deb.toISOString(), fin: fin.toISOString() }).eq("id", id);
    if (error) { dit("Oups, ça n’a pas marché. Réessaie."); return null; }
    /* montré tout de suite, relu derrière (comme « Déplacer ») */
    [S.rdv, S.tous].forEach(l => (Array.isArray(l) ? l : []).forEach(x => { if (x.id === id) { x.debut = deb.toISOString(); x.fin = fin.toISOString(); } }));
    try { rendu(); } catch (e) {}
    try { relitDerriere(); } catch (e) {}
    return new Date(r.debut);   /* l'heure d'où il revient */
  }

  /* ---------- 2) le bandeau « Déplacé à 12 h 30 » + « Annuler » ---------- */
  let B = null, minuteur = 0;
  const cache = () => { clearTimeout(minuteur); if (B) B.classList.remove("on"); };
  window.hiCache = cache;   /* 17/12 : un déplacement qui rate cache le bandeau (app2.js deplaceVite) */
  window.hiDeplace = function (id, ancienDebut, nouveauDebut) {
    const de = new Date(ancienDebut), a = new Date(nouveauDebut);
    if (!id || isNaN(de) || isNaN(a) || +de === +a) return;
    if (!B) {
      B = document.createElement("div"); B.className = "hi-band"; B.setAttribute("role", "status");
      B.innerHTML = '<span></span><button type="button">Annuler</button>';
      /* il ne part pas tant que le doigt est dessus */
      B.addEventListener("pointerdown", () => clearTimeout(minuteur));
      B.addEventListener("pointerup", () => { clearTimeout(minuteur); minuteur = setTimeout(cache, 2500); });   /* 18/12 : 2,5 s après le doigt levé (16/12 : 6 s, avant 3 s) */
    }
    if (B.parentNode !== E) E.appendChild(B);
    /* en bas, 12 px au-dessus de la barre (la place de « Tu veux changer la couleur de ton appli ? ») : « Annuler » est sous le pouce */
    /* mesuré sans les mouvements en cours (la barre glisse encore quand une fenêtre se ferme) et dans les mesures de l'écran (#E peut être réduit sur ordinateur) */
    const nav = E.querySelector("nav.ong") || E.querySelector("nav");
    let haut = 0, n = nav; while (n && n !== E) { haut += n.offsetTop; n = n.offsetParent; }
    B.style.bottom = (nav && n === E ? Math.round(E.clientHeight - haut + 12) : 24) + "px";
    B.firstChild.textContent = memeJour(de, a) ? "Déplacé à " + heure(a) : "Déplacé " + jourCourt(a, false) + " à " + heure(a);
    B.lastChild.onclick = async ev => {
      ev.stopPropagation(); const b = ev.currentTarget; if (b.disabled) return; b.disabled = true; cache();
      try { if (await remet(id, de)) dit("Remis " + versOu(de, a)); } finally { b.disabled = false; }
    };
    B.classList.remove("on"); void B.offsetWidth;
    requestAnimationFrame(() => B.classList.add("on"));
    montreA = Date.now();
    clearTimeout(minuteur); minuteur = setTimeout(cache, 3000);   /* 18/12 (Marie : « genre 2 secondes et demie, 3 secondes ») : 3 s (16/12 : 10 s, avant 6 s) */
  };
  /* 18/12 : elle touche ailleurs (le planning, un autre rendez-vous, défiler…) = elle passe à autre chose : le bandeau s'en va tout de suite.
     Pas dans le premier tiers de seconde (le même geste que le déplacement). */
  let montreA = 0;
  document.addEventListener("pointerdown", e => { if (B && B.classList.contains("on") && !e.target.closest(".hi-band") && Date.now() - montreA > 300) cache(); }, true);
  /* une fenêtre qui s'ouvre ou un autre onglet : le bandeau s'en va */
  document.addEventListener("click", e => { if (B && B.classList.contains("on") && !e.target.closest(".hi-band") && e.target.closest("[data-go], nav")) cache(); }, true);

  /* ---------- 1) la page Historique ---------- */
  let L = [], confirme = false;
  const COLS = "id,rendez_vous_id,cliente_id,rdv_debut,quand,type,par,ancien_debut,nouveau_debut,ancien_prix,nouveau_prix,clientes(prenom,nom),rendez_vous(id,debut,fin,statut,titre,clientes(prenom,nom))";
  /* une ligne se montre si on sait encore de quel rendez-vous ou de quelle cliente elle parle */
  const garde = e => !!(e.rendez_vous || e.cliente_id);
  /* 21/12 (sql/83) : un rendez-vous supprimé n'est plus là (e.rendez_vous vide) : la cliente et le jour viennent de la ligne elle-même */
  const cliDe = e => (e.rendez_vous && e.rendez_vous.clientes) || e.clientes || null;
  const jourRdv = e => e.rendez_vous ? new Date(e.rendez_vous.debut) : e.rdv_debut ? new Date(e.rdv_debut) : null;
  const nomDe = e => { const r = e.rendez_vous, c = cliDe(e); return c ? [c.prenom, c.nom].filter(Boolean).join(" ") || "Cliente" : (r && r.titre) || "Rendez-vous"; };
  function titreJour(d) {
    const auj = new Date(), hier = new Date(); hier.setDate(hier.getDate() - 1);
    return memeJour(d, auj) ? "Aujourd’hui" : memeJour(d, hier) ? "Hier" : Maj(jourLong(d)) + (d.getFullYear() !== auj.getFullYear() ? " " + d.getFullYear() : "");
  }
  /* chaque ligne : ce qui a changé, par qui, et « Remettre » sous le dernier changement d'un rendez-vous déplacé */
  function prepare(rows) {
    const parRdv = {};
    rows.forEach(e => { const k = e.rendez_vous_id || "x" + e.id; (parRdv[k] = parRdv[k] || []).push(e); });   /* rendez-vous supprimé : chaque ligne seule */   /* déjà du plus récent au plus ancien */
    Object.values(parRdv).forEach(es => es.forEach((e, i) => {
      if (e.type !== "deplace") return;
      const avant = es.slice(i + 1).find(x => x.type === "deplace");
      /* un déplacement qui revient pile à l'heure d'avant = « Remis » */
      e._remis = !!(avant && +new Date(e.nouveau_debut) === +new Date(avant.ancien_debut));
      const r = e.rendez_vous;
      e._remettre = i === 0 && !e._remis && r && r.statut !== "annule" && +new Date(r.debut) === +new Date(e.nouveau_debut);
    }));
    return rows;
  }
  function ligne(e) {
    const r = e.rendez_vous, c = cliDe(e), prenom = c && c.prenom, j = jourRdv(e);
    const par = e.par === "cliente" ? "Par " + ec(prenom || "ta cliente") + ", en ligne" : "Par toi";
    const de = new Date(e.ancien_debut), a = new Date(e.nouveau_debut);
    let quoi = "";
    if (e.type === "deplace") quoi = e._remis ? "Remis à " + heure(a) + ", " + jourLong(a)
      : memeJour(de, a) ? "Déplacé de " + heure(de) + " à " + heure(a) + ", " + jourLong(a) : "Déplacé " + trajet(de, a);
    else if (e.type === "annule") quoi = j ? "Rendez-vous du " + jourLong(j) + " annulé" : "Rendez-vous annulé";
    else if (e.type === "prix") quoi = "Prix changé de " + prix(e.ancien_prix) + " à " + prix(e.nouveau_prix) + (j ? ", " + jourLong(j) : "");
    /* 21/12 (Marie : « j'ai supprimé son rendez-vous […] dans historique […] il n'y avait pas écrit ») */
    else if (e.type === "supprime") quoi = j ? "Rendez-vous du " + jourLong(j) + " à " + heure(j) + " supprimé" : "Rendez-vous supprimé";
    const bouton = e._remettre ? `<button type="button" data-hi-remet="${ec(e.rendez_vous_id)}" data-de="${ec(e.ancien_debut)}" data-a2="${ec(e.nouveau_debut)}">Remettre ${ec(versOu(de, a))}</button>` : "";
    return `<li><div class="hi-l1"><b>${ec(nomDe(e))}</b><span>${heure(new Date(e.quand))}</span></div><div class="hi-quoi">${quoi}</div><small>${par}</small>${bouton}</li>`;
  }
  const VIDE = `<div class="hi-vide"><b>Rien pour l’instant</b>Chaque fois qu’un rendez-vous est déplacé, annulé, supprimé ou change de prix, par toi ou par ta cliente, ça s’écrit ici. Ce qui a plus de 6 mois s’efface tout seul.</div>`;
  function html() {
    if (!L.length) return VIDE;
    /* 20/12 : « Effacer l'historique » EN HAUT (pilule), et sa question s'ouvre au même endroit ; en bas, seulement « 6 mois » */
    let h = confirme
      ? `<div class="hi-conf"><b>Effacer tout l’historique ?</b><p>Tes rendez-vous ne bougent pas. Seule cette liste s’efface.</p><button type="button" class="oui" data-hi-eff="oui">Effacer</button><button type="button" class="non" data-hi-eff="non">Garder</button></div>`
      : `<button type="button" class="hi-eff hi-haut" data-hi-eff="demande">Effacer l’historique</button>`, jour = "";
    L.forEach(e => { const j = titreJour(new Date(e.quand)); if (j !== jour) { h += (jour ? "</ol>" : "") + `<p class="hi-jour">${j}</p><ol class="hi-liste">`; jour = j; } h += ligne(e); });
    h += "</ol>";
    h += `<p class="hi-6m">Ce qui a plus de 6 mois s’efface tout seul.</p>`;
    return h;
  }
  const pg = () => E.querySelector(".feuille .hi-page");
  const dessine = () => { const p = pg(); if (p) { p.classList.remove("hi-attend"); p.innerHTML = html(); } };
  async function charge() {
    const { data, error } = await sb.from("rdv_historique")
      .select(COLS)
      .order("quand", { ascending: false }).limit(400);
    if (error) { console.warn(error); const p = pg(); if (p) { p.classList.remove("hi-attend"); p.innerHTML = `<div class="hi-vide"><b>Pas de réseau</b>Réessaie dans un instant.</div>`; } return; }
    L = prepare((data || []).filter(garde)); dessine();
  }

  document.addEventListener("click", async e => {
    const t = e.target; if (!t.closest) return;
    if (t.closest('[data-hi="ouvre"]')) {
      e.preventDefault(); e.stopPropagation(); confirme = false;
      ouvre(`<h3>Historique</h3><div class="sous">Les changements de tes rendez-vous</div><div class="hi-page hi-attend"></div>`);
      return charge();
    }
    const f = t.closest("[data-hi-eff]");
    if (f) {
      e.preventDefault(); e.stopPropagation(); const k = f.dataset.hiEff;
      if (k === "demande") { confirme = true; dessine(); }   /* 20/12 : la question s’ouvre en haut, à la place de la pilule : rien à faire défiler */
      else if (k === "non") { confirme = false; dessine(); }
      else {
        f.disabled = true;
        const { error } = await sb.from("rdv_historique").delete().eq("pro_id", S.user.id);
        f.disabled = false; if (error) return dit("Oups, ça n’a pas marché. Réessaie.");
        L = []; confirme = false; dessine(); dit("Historique effacé");
      }
      return;
    }
    const b = t.closest("[data-hi-remet]"); if (!b) return;
    e.preventDefault(); e.stopPropagation(); if (b.disabled) return; b.disabled = true;
    const de = new Date(b.dataset.de), a = new Date(b.dataset.a2);
    if (await remet(b.dataset.hiRemet, de)) { dit("Remis " + versOu(de, a)); if (pg()) await charge(); MINI.cle = ""; }
    else b.disabled = false;
  }, true);

  /* ---------- 3) 15/12 (Marie : « quand je déplace quelqu'un, quand je clique sur le rdv ou sur sa fiche cliente, faut qu'en bas il y ait l'historique
     (sauf si je l'ai effacé) ; tu sais, en bas de Absence, Annuler ou Supprimer ») ----------
     Tout en bas de la fenêtre d'un rendez-vous (.feuille.eg-rdv) : les changements de CE rendez-vous.
     Tout en bas de la fiche d'une cliente (.fi-nom) : les changements de SES rendez-vous.
     Mêmes lignes que Réglages › Historique (table rdv_historique) : « Effacer l'historique » les enlève ici aussi ; rien à montrer = rien d'affiché. */
  const st2 = document.createElement("style");
  st2.textContent = `
.hi-mini{margin:26px 0 4px;text-align:left}
/* la fenêtre du rendez-vous range ses parties avec « order » (jusqu'à 70 pour « Absence, annuler ou supprimer ») : l'historique passe après tout */
html body #E .feuille .fc>.hi-mini{order:99!important;grid-column:1/-1}
.hi-mini>p{margin:0 0 8px 4px;font:500 16px Jost,system-ui,sans-serif;color:var(--v-fonce,#1C2B4B)}
.hi-mini .hi-liste{background:#fff;border-radius:16px;box-shadow:0 1px 0 rgba(20,25,40,.04)}
.hi-mini .hi-liste li{padding:12px 16px}
.hi-mini .hi-liste li+li{border-top:1px solid rgba(28,43,75,.08)}
.hi-mini .hi-quoi{margin:0}
.hi-mini .hi-plus{display:block;margin:8px auto 0;min-height:40px;padding:0 16px;border:0;background:none;color:var(--v-acc,#B5475E);font:500 15px Jost,system-ui,sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}
/* 18/12 : « Effacer son historique », rouge et à part (sous « Voir les … autres ») */
.hi-mini .hi-eff{margin:18px auto 0;font-size:15px}
.hi-mini .hi-conf{margin:18px 0 4px}`;
  document.head.appendChild(st2);
  /* conf : la question « Effacer tout son historique ? » est ouverte ; ids : les rendez-vous de la cliente (ce qu'on efface) */
  const MINI = { cle: "", rows: null, tout: false, n: 0, conf: false, ids: [] };
  /* « mardi 15 décembre à 10 h » : quand le changement a été fait */
  const quand = d => { const auj = new Date(), hier = new Date(); hier.setDate(hier.getDate() - 1);
    return (memeJour(d, auj) ? "aujourd’hui" : memeJour(d, hier) ? "hier" : "le " + jourLong(d) + (d.getFullYear() !== auj.getFullYear() ? " " + d.getFullYear() : "")) + " à " + heure(d); };
  function ligneMini(e, avecNom) {
    const tmp = document.createElement("div"); tmp.innerHTML = ligne(e);
    const li = tmp.firstChild, l1 = li.querySelector(".hi-l1"), sm = li.querySelector("small");
    /* dans la fenêtre du rendez-vous, son nom est déjà en haut : seulement ce qui a changé */
    if (!avecNom && l1) l1.remove(); else if (l1) l1.lastChild.remove();
    if (sm) sm.textContent = sm.textContent + ", " + quand(new Date(e.quand));
    return li.outerHTML;
  }
  function cible() {
    const f = E.querySelector(".feuille"), fc = f && f.querySelector(".fc"); if (!fc) return null;
    if (f.classList.contains("eg-rdv")) { const b = fc.querySelector("[data-id]"); return b ? { fc, type: "rdv", id: b.dataset.id } : null; }
    if (fc.querySelector(".fi-nom")) { const b = fc.querySelector("[data-cli-ph],[data-fx-env],[data-cf-envoie],[data-c]");
      const id = b && (b.dataset.cliPh || b.dataset.fxEnv || b.dataset.cfEnvoie || b.dataset.c); return id ? { fc, type: "cli", id } : null; }
    return null;
  }
  function pose(c) {
    let bloc = c.fc.querySelector(":scope > .hi-mini");
    const rows = MINI.rows || [];
    if (!rows.length) { if (bloc) bloc.remove(); return; }
    const vus = MINI.tout ? rows : rows.slice(0, 5);
    /* sur la fiche, le titre a l'allure de « Ses visites », « Ce que je sais » (.fi-k) ; son nom n'est pas répété sur chaque ligne */
    const h = (c.type === "cli" ? `<div class="fi-k">Son historique</div>` : `<p>Historique</p>`) + `<ol class="hi-liste">${vus.map(e => ligneMini(e, false)).join("")}</ol>` +
      (rows.length > vus.length ? `<button type="button" class="hi-plus" data-hi-plus>Voir les ${rows.length - vus.length} autres</button>` : "") +
      /* 18/12 (Marie : « il faut aussi le bouton supprimer tout l'historique de la cliente ») : sur la fiche seulement, avec une question avant */
      (c.type !== "cli" ? "" : MINI.conf
        ? `<div class="hi-conf"><b>Effacer tout son historique ?</b><p>Ses rendez-vous ne bougent pas. Seule cette liste s’efface.</p><button type="button" class="oui" data-hi-cli="oui">Effacer</button><button type="button" class="non" data-hi-cli="non">Garder</button></div>`
        : `<button type="button" class="hi-eff" data-hi-cli="demande">Effacer son historique</button>`);
    if (!bloc) { bloc = document.createElement("div"); bloc.className = "hi-mini"; }
    if (bloc._h !== h) { bloc._h = h; bloc.innerHTML = h; }   /* comparé à ce qu'on a écrit (innerHTML relu change les espaces insécables) : pas de boucle */
    if (c.fc.lastElementChild !== bloc) c.fc.appendChild(bloc);   /* toujours tout en bas, même quand la fiche se redessine */
  }
  async function chargeMini(c, cle) {
    const n = ++MINI.n;
    let q = sb.from("rdv_historique")
      .select(COLS);
    if (c.type === "rdv") q = q.eq("rendez_vous_id", c.id);
    /* 21/12 (sql/83) : chaque ligne connaît sa cliente : ses rendez-vous supprimés comptent aussi */
    else q = q.eq("cliente_id", c.id);
    const { data, error } = await q.order("quand", { ascending: false }).limit(200);
    if (n !== MINI.n || MINI.cle !== cle) return;   /* une autre fenêtre a été ouverte entre-temps */
    if (error) { console.warn(error); MINI.rows = []; return; }
    MINI.rows = prepare((data || []).filter(garde));
    const c2 = cible(); if (c2 && c2.type + c2.id === cle) pose(c2);
  }
  let prevu = 0;
  /* setTimeout et pas requestAnimationFrame : il marche aussi quand l'appli n'est pas au premier plan */
  const regarde = () => { if (prevu) return; prevu = setTimeout(() => { prevu = 0;
    const c = cible(); if (!c) { MINI.cle = ""; return; }
    const cle = c.type + c.id;
    if (cle !== MINI.cle) { MINI.cle = cle; MINI.rows = null; MINI.tout = false; MINI.conf = false; MINI.ids = []; chargeMini(c, cle); return; }
    if (MINI.rows) pose(c); }, 0); };
  const go = () => { if (typeof E === "undefined" || !E) return setTimeout(go, 300);
    new MutationObserver(regarde).observe(E, { childList: true, subtree: true }); regarde(); };
  go();
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-hi-plus]"); if (!b) return;
    e.preventDefault(); e.stopPropagation(); MINI.tout = true; const c = cible(); if (c) pose(c);
  }, true);
  /* 18/12 : « Effacer son historique » sur la fiche cliente : question, puis on efface les lignes de SES rendez-vous (serveur : « mon historique effacer ») */
  document.addEventListener("click", async e => {
    const b = e.target.closest && e.target.closest("[data-hi-cli]"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    const c = cible(); if (!c || c.type !== "cli") return;
    const k = b.dataset.hiCli;
    /* la question est la dernière chose de la fiche : on descend tout en bas (marge du bas comprise), pas collée au bord de l'écran */
    if (k === "demande") { MINI.conf = true; pose(c); const f = c.fc.closest(".feuille"); if (f) f.scrollTo({ top: f.scrollHeight, behavior: RM() ? "auto" : "smooth" }); return; }
    if (k === "non") { MINI.conf = false; return pose(c); }
    if (b.disabled) return; b.disabled = true;
    const cle = MINI.cle;
    const { error } = await sb.from("rdv_historique").delete().eq("pro_id", S.user.id).eq("cliente_id", c.id);
    b.disabled = false;
    if (error) return dit("Oups, ça n’a pas marché. Réessaie.");
    if (MINI.cle === cle) { MINI.rows = []; MINI.conf = false; const c2 = cible(); if (c2) pose(c2); }
    dit("Historique effacé");
  }, true);
  /* un rendez-vous déplacé, remis ou annulé pendant que la fenêtre est ouverte : la liste se relit */
  const rhd = window.hiDeplace; window.hiDeplace = function () { MINI.cle = ""; return rhd.apply(this, arguments); };
})();
