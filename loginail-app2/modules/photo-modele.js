/* ===== 10/12 (D260, Marie : « photo quand une cliente réserve sur le site pour que la pro voie ce qu'elle va faire directement ») =====
   Maquette validée : http://192.168.1.13:8792/photo-resa-1012.html (onglets 1 et 2).
   · Fiche du rendez-vous : si la cliente a joint une photo en réservant (table photos_modeles, sql/53 : chemin dans le seau privé
     photos-clientes/<pro>/modeles/<rdv>.jpg, rangée par la fonction serveur photo-modele), une carte « Son modèle » sous les 3 ronds ;
     on la touche → la photo en grand (toucher n'importe où pour fermer).
   · Planning (Jour, 3 jours, Semaine) : plus d'étiquette « en ligne » ni de point (Marie : « ça sert pas », « Oui, les deux »).
     « Réservé en ligne » reste écrit dans la fiche.
   Chargé APRÈS fiche-rdv.js. Ne touche à aucun autre fichier : la carte est posée dans la grille de la fiche (order 25 = entre
   les ronds 20-23 et la liste blanche 30). La photo s'efface toute seule 30 jours après le rendez-vous (serveur). */
(function () {
  if (typeof sb === "undefined") return;
  const SEAU = "photos-clientes";
  let DEMO = false; try { DEMO = localStorage.getItem("loginail-demo") === "1"; } catch (e) {}
  const tous = () => { try { return (S.tous || []).concat(S.rdv || []); } catch (e) { return []; } };
  const rdvDe = id => tous().find(r => String(r.id) === String(id));

  /* démo (app.loginail.fr sans compte) : le prochain rendez-vous pris en ligne a une photo d'exemple */
  const demo = () => { if (!DEMO) return; const T = tous(); if (!T.length || T.some(r => r.photo_modele)) return;
    const now = new Date().toISOString(), r = T.filter(r => r.source === "en_ligne" && r.statut === "prevu" && r.cliente_id && r.debut > now).sort((a, b) => a.debut.localeCompare(b.debut))[0];
    if (r) T.filter(x => x.id === r.id).forEach(x => { x.photo_modele = "loginail-site/exemple-dilerna/french-amande.webp"; }); };

  /* le chemin de la photo d'un rendez-vous pris en ligne (gardé 1 min quand il n'y en a pas : une photo peut arriver juste après) ;
     tant que sql/53 n'est pas lancé, la table n'existe pas : rien ne s'affiche, rien ne casse */
  const CH = {};
  async function chemin(r) {
    if (r.photo_modele) return r.photo_modele;   /* démo */
    if (DEMO || r.source !== "en_ligne") return null;
    const c = CH[r.id]; if (c && (c.v || c.t > Date.now())) return c.v;
    try { const { data, error } = await sb.from("photos_modeles").select("chemin").eq("rendez_vous_id", r.id).maybeSingle();
      const v = !error && data && data.chemin || null; CH[r.id] = { v, t: Date.now() + 60e3 }; return v; } catch (e) { return null; }
  }
  /* le lien de la photo : privé, valable 1 heure, gardé en mémoire pour ne pas le redemander à chaque ouverture */
  const LIENS = {};
  async function lien(chemin) {
    if (DEMO && /^loginail-site\//.test(chemin)) return chemin;
    const l = LIENS[chemin]; if (l && l.t > Date.now()) return l.u;
    try { const { data, error } = await sb.storage.from(SEAU).createSignedUrl(chemin, 3600); if (error || !data || !data.signedUrl) return null;
      LIENS[chemin] = { u: data.signedUrl, t: Date.now() + 50 * 60e3 }; return data.signedUrl; } catch (e) { return null; }
  }

  const st = document.createElement("style"); st.id = "photo-modele-css";
  st.textContent = `
html.v9 body #E .feuille.eg-rdv:has(.pm-c) .og-f{margin-top:16px!important}
html.v9 body #E .feuille.eg-rdv .pm-c{order:25!important;display:flex;align-items:center;gap:14px;width:100%;margin:0;padding:10px 14px 10px 10px;border:0;border-radius:18px;background:#fff;text-align:left;font:inherit;color:var(--n9-nuit,#1C2B4B);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .16s cubic-bezier(.2,.8,.2,1)}
html.v9 body #E .feuille.eg-rdv .pm-c:active{transform:scale(.98)}
html.v9 body #E .feuille.eg-rdv .pm-c img{flex:none;width:64px;height:64px;border-radius:12px;object-fit:cover;background:var(--n9-fond,#EEF3F8)}
html.v9 body #E .feuille.eg-rdv .pm-c span{flex:1;display:flex;flex-direction:column;gap:3px;min-width:0}
html.v9 body #E .feuille.eg-rdv .pm-c b{font:600 16px/1.2 Jost,system-ui,sans-serif}
html.v9 body #E .feuille.eg-rdv .pm-c small{font:400 13.5px/1.3 Jost,system-ui,sans-serif;color:var(--n9-gris,#6B7A90)}
html.v9 body #E .feuille.eg-rdv .pm-c i{flex:none;width:8px;height:8px;border-right:2px solid #9AA8BA;border-top:2px solid #9AA8BA;transform:rotate(45deg);margin-right:4px}
.pm-g{position:fixed;inset:0;z-index:99999;background:#0B0F17;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:calc(env(safe-area-inset-top) + 60px) 16px calc(env(safe-area-inset-bottom) + 24px);opacity:0;transition:opacity .2s ease-out;-webkit-tap-highlight-color:transparent}
.pm-g.on{opacity:1}
.pm-g img{max-width:100%;max-height:calc(100% - 90px);border-radius:16px;transform:scale(.96);transition:transform .28s cubic-bezier(.2,.8,.2,1)}
.pm-g.on img{transform:none}
.pm-g p{margin:18px 8px 0;max-width:330px;text-align:center;font:400 14px/1.45 Jost,system-ui,sans-serif;color:rgba(255,255,255,.78)}
.pm-g p b{display:block;font-weight:600;font-size:16px;color:#fff;margin-bottom:2px}
.pm-g button{position:absolute;top:calc(env(safe-area-inset-top) + 14px);right:14px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;font-size:24px;line-height:1;cursor:pointer}
@media (prefers-reduced-motion:reduce){.pm-g,.pm-g img{transition:none}.pm-g img{transform:none}}
/* Planning : plus d'étiquette « en ligne » (Jour) ni de point (3 jours, Semaine) — D260 */
html body #E#E#E#E .vue[data-p="ag"] em.en-ligne{display:none!important}
html body #E#E#E#E .vue[data-p="ag"] .av-g .av-b.av-enl::after{display:none!important;content:none!important}`;
  document.head.appendChild(st);

  function grand(u, prenom) {
    const g = document.createElement("div"); g.className = "pm-g"; g.setAttribute("role", "dialog"); g.setAttribute("aria-modal", "true"); g.setAttribute("aria-label", "Sa photo");
    g.innerHTML = `<button type="button" aria-label="Fermer">×</button><img alt=""><p><b></b>Envoyé en réservant sur ton site. Toi seule le vois ; il s'efface 30 jours après le rendez-vous.</p>`;
    g.querySelector("img").src = u; g.querySelector("img").alt = `Le modèle envoyé par ${prenom}`; g.querySelector("b").textContent = `Le modèle de ${prenom}`;
    document.body.appendChild(g); requestAnimationFrame(() => g.classList.add("on"));
    const ferme = () => { g.classList.remove("on"); document.removeEventListener("keydown", cle); setTimeout(() => g.remove(), 200); };
    const cle = e => { if (e.key === "Escape") ferme(); };
    g.addEventListener("click", ferme); document.addEventListener("keydown", cle); g.querySelector("button").focus({ preventScroll: true });
  }

  let enCours = null;
  async function pose() {
    demo();
    const f = document.querySelector("#E .feuille.eg-rdv"); if (!f || f.querySelector(".pm-c")) return;
    const b = f.querySelector("[data-a='encaisser'][data-id], [data-rv='modifier'][data-id], [data-id]"), id = b && b.dataset.id, r = id && rdvDe(id);
    if (!r) return;
    const box = f.querySelector(".fr-box"); if (!box) return;
    if (enCours === f) return; enCours = f;
    const ch = await chemin(r), u = ch && await lien(ch); enCours = null;
    if (!u || !f.isConnected || f.querySelector(".pm-c")) return;
    const prenom = (r.clientes && r.clientes.prenom) || "ta cliente";
    const c = document.createElement("button"); c.className = "pm-c"; c.type = "button"; c.setAttribute("aria-label", `Voir la photo de ${prenom}`);
    c.innerHTML = `<img alt=""><span><b>Sa photo</b><small>Envoyée en réservant</small></span><i aria-hidden="true"></i>`;
    c.querySelector("img").src = u;
    c.addEventListener("click", e => { e.stopPropagation(); grand(u, prenom); });
    box.parentNode.insertBefore(c, box);
  }
  let t = 0; new MutationObserver(() => { cancelAnimationFrame(t); t = requestAnimationFrame(pose); }).observe(document.body, { childList: true, subtree: true });
  pose();
})();
