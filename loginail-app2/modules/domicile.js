/* ===== 20/12 (D360, Marie : « je me déplace à domicile… un rayon de kilomètres… qu'on puisse la voir en prenant la réservation », puis « Oui, code-le ») =====
   Maquette validée : http://192.168.1.13:8792/domicile-2012.html
   · Mon site › Adresse : « Je me déplace à domicile » (interrupteur), « Jusqu'à » 2 à 50 km autour du salon, « Frais de déplacement » en €.
     Enregistré dans sites.donnees.domicile {on, km, frais} (contenu.js). La POSITION du salon ne va jamais dans le site (adresse cachée, sql/54) :
     elle part dans la table domicile_centre (sql/80), que seule la pro peut lire ; le site demande au serveur « à combien de km ? ».
   · Le rendez-vous réservé « Chez moi » (rendez_vous.lieu = 'domicile', adresse_domicile, domicile_km, frais_deplacement, sql/80) :
     la petite maison à côté du prénom (Accueil, Planning, réservations en ligne), et dans la fiche du rendez-vous un bloc « À domicile »
     (adresse, km, Itinéraire, Copier l'adresse, frais compris dans le prix). Le serveur a déjà ajouté les frais au prix : Encaisser les compte.
   Tant que sql/80 n'est pas lancé : rien ne s'affiche, rien ne casse (la table et les colonnes n'existent pas). */
(function () {
  let DEMO = false; try { DEMO = localStorage.getItem("loginail-demo") === "1"; } catch (e) {}
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const eur = n => (Math.round(+n * 100) / 100).toString().replace(".", ",") + " €";
  const MAISON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9H4zM10 20v-5h4v5"/></svg>';
  const listes = () => { try { return [S.rdv || [], S.cloche || [], S.tous || []]; } catch (e) { return []; } };
  const rdvDe = id => { for (const L of listes()) { const r = L.find(x => String(x.id) === String(id)); if (r && r.lieu === "domicile") return r; } return null; };
  const ville = a => { const m = String(a || "").match(/\b\d{5}\s+(.+)$/); return m ? m[1].trim() : ""; };

  /* ---------- démo (app.loginail.fr sans compte) : Diane vient… non, on va chez Diane ---------- */
  let demoId = null;
  const demo = () => { if (!DEMO) return; const T = [].concat(...listes()); if (!T.length) return;
    if (!demoId) { const now = new Date().toISOString(), fut = T.filter(r => r.statut === "prevu" && r.cliente_id && r.debut > now).sort((a, b) => a.debut.localeCompare(b.debut));
      const dia = fut.find(r => r.clientes && /^Diane/.test(r.clientes.prenom || ""));
      const r = dia || fut.find(r => r.source === "en_ligne"); if (!r) return; demoId = r.id; }
    T.filter(x => x.id === demoId && !x.lieu).forEach(x => { x.lieu = "domicile"; x.adresse_domicile = "45 boulevard Baille, 13005 Marseille"; x.domicile_km = 2; x.frais_deplacement = 10; if (x.prix != null) x.prix = +x.prix + 10; }); };

  /* la petite base de la démo (demo-salon.js) reçoit la même chose : toutes les lectures (Demain, fiche…) disent pareil, prix compris */
  (async () => { if (!DEMO || !window.SB_DEMO || !SB_DEMO.from) return; try {
    const { data: cl } = await SB_DEMO.from("clientes").select("*"), di = (cl || []).find(c => /^Diane/.test(c.prenom || "")); if (!di) return;
    const { data: rv } = await SB_DEMO.from("rendez_vous").select("*"), now = new Date().toISOString();
    const r = (rv || []).filter(r => r.cliente_id === di.id && r.statut === "prevu" && r.debut > now).sort((a, b) => a.debut.localeCompare(b.debut))[0]; if (!r || r.lieu) return;
    if (!demoId) demoId = r.id; if (demoId !== r.id) return;
    await SB_DEMO.from("rendez_vous").update({ lieu: "domicile", adresse_domicile: "45 boulevard Baille, 13005 Marseille", domicile_km: 2, frais_deplacement: 10, prix: r.prix == null ? null : +r.prix + 10 }).eq("id", r.id);
  } catch (e) {} })();

  /* ---------- Mon site › Adresse : le réglage (dessiné par contenu.js, dans la même fenêtre) ---------- */
  const bloc = b => { const D = b.domicile || {}, on = D.on === true, km = +D.km || 15, fr = D.frais == null ? 0 : +D.frais;
    return `<div class="liste dm-bloc" style="margin-top:12px">
      <div class="ligne"><div class="t">Je me déplace à domicile<span>Tes clientes peuvent choisir « Chez moi » en réservant</span></div><button class="sw${on ? " on" : ""}" data-dm-sw role="switch" aria-checked="${on}" aria-label="Je me déplace à domicile"></button></div>
      <div class="dm-plus${on ? " ouvert" : ""}"><div>
        <div class="ligne dm-l-km"><div class="dm-km"><div class="t">Jusqu’à</div><b data-dm-kmt>${km} km</b></div>
          <input class="dm-r" type="range" min="2" max="50" step="1" value="${km}" data-dm-km aria-label="Jusqu’à combien de kilomètres autour de ton salon">
          <div class="dm-bornes"><span>2 km</span><span>autour de ton salon</span><span>50 km</span></div></div>
        <div class="ligne"><div class="t">Frais de déplacement<span>Ajoutés au prix, 0 € si c’est offert</span></div><label class="dm-eu"><input inputmode="decimal" value="${esc(String(fr).replace(".", ","))}" maxlength="6" data-dm-frais aria-label="Frais de déplacement en euros">€</label></div>
      </div></div></div>`; };
  document.addEventListener("input", e => { const r = e.target.closest && e.target.closest("[data-dm-km]"); if (!r) return;
    const t = r.closest(".dm-bloc").querySelector("[data-dm-kmt]"); if (t) t.textContent = r.value + " km"; }, true);

  /* ---------- la position du salon, pour le serveur seulement (sql/80) ---------- */
  const cle = b => [b.rue, b.cp, b.ville].map(x => String(x || "").trim().toLowerCase()).join("|");
  async function centre(b, discret) {
    if (DEMO || !b || !b.domicile || b.domicile.on !== true) return;
    let uid = null; try { uid = S.user && S.user.id; } catch (e) {} if (!uid || typeof sb === "undefined") return;
    const k = cle(b); try { if (discret && localStorage.getItem("loginail-dom-centre") === uid + "|" + k) return; } catch (e) {}
    let la = null, lo = null;
    const q = [b.rue, [b.cp, b.ville].filter(Boolean).join(" ")].map(x => String(x || "").trim()).filter(Boolean).join(", ");
    if (q.length > 3) try { const j = await fetch("https://data.geopf.fr/geocodage/search?limit=1&index=address&q=" + encodeURIComponent(q)).then(r => r.json());
      const f = j && j.features && j.features[0]; if (f && f.properties && f.properties.score > .4) [lo, la] = f.geometry.coordinates; } catch (e) {}
    const P = b.position || {}; if (la == null && +P.latitude && +P.longitude) { la = +P.latitude; lo = +P.longitude; }
    if (la == null) { if (!discret) setTimeout(() => { try { dit("Adresse introuvable : vérifie la rue et la ville, sinon « Chez moi » ne s’affiche pas sur ton site"); } catch (e) {} }, 2200); return; }
    const { error } = await sb.from("domicile_centre").upsert({ pro_id: uid, lat: la, lon: lo, maj_le: new Date().toISOString() });
    if (!error) try { localStorage.setItem("loginail-dom-centre", uid + "|" + k); } catch (e) {}
  }
  /* au démarrage : si l'envoi avait raté (pas de réseau…), on le refait sans rien dire */
  let essais = 0; const auDebut = () => { let b = null, u = null; try { b = JSON.parse(localStorage.getItem("loginail-brouillon")); u = S.user; } catch (e) {}
    if (u && b) return centre(b, true); if (++essais < 20) setTimeout(auDebut, 3000); };
  setTimeout(auDebut, 4000);

  /* ---------- styles ---------- */
  const F = "html.v9 body #E .feuille.eg-rdv";
  const st = document.createElement("style"); st.id = "domicile-css";
  st.textContent = `
.dm-bloc .dm-plus{display:grid;grid-template-rows:0fr;transition:grid-template-rows .32s cubic-bezier(.2,.8,.2,1)}
.dm-bloc .dm-plus.ouvert{grid-template-rows:1fr}
.dm-bloc .dm-plus>div{overflow:hidden;min-height:0}
.dm-bloc .dm-l-km{display:block}
.dm-bloc .dm-km{display:flex;align-items:baseline;justify-content:space-between}
.dm-bloc .dm-km b{font-size:20px;font-variant-numeric:tabular-nums}
.dm-bloc .dm-r{display:block;width:100%;height:32px;margin:6px 0 0;accent-color:var(--n9-nuit,#2F4C7A);touch-action:pan-y}
.dm-bloc .dm-bornes{display:flex;justify-content:space-between;font-size:12px;opacity:.6}
.dm-bloc .dm-eu{display:flex;align-items:center;gap:6px;font-weight:600;flex:none}
.dm-bloc .dm-eu input{width:64px;min-height:40px;box-sizing:border-box;text-align:right;border:0;border-radius:12px;padding:8px 10px;background:var(--n9-fond,#EEF3F8);font:inherit;font-size:16px;color:inherit}
@media (prefers-reduced-motion:reduce){.dm-bloc .dm-plus{transition:none}}
${F} .dm-rdv{order:24!important;grid-column:1/-1!important;display:block;width:100%;box-sizing:border-box;margin:16px 0!important;padding:14px 16px;border-radius:18px;background:#fff;color:var(--n9-nuit,#1C2B4B);text-align:left}
${F} .dm-rdv .dm-t{display:flex;align-items:center;gap:8px;font:600 15px/1.2 Jost,system-ui,sans-serif}
${F} .dm-rdv .dm-t small{margin-left:auto;font-weight:400;font-size:13px;color:var(--n9-gris,#6B7A90)}
${F} .dm-rdv p{margin:8px 0 0;font:400 15.5px/1.38 Jost,system-ui,sans-serif;overflow-wrap:anywhere}
${F} .dm-rdv .dm-fr{margin-top:4px;font-size:13px;color:var(--n9-gris,#6B7A90)}
${F} .dm-rdv .dm-b{display:flex;gap:8px;margin-top:12px}
${F} .dm-rdv .dm-b button{flex:1;min-height:44px;margin:0;border:0;border-radius:14px;background:var(--n9-fond,#EEF3F8);color:inherit;font:500 15px/1 Jost,system-ui,sans-serif;cursor:pointer;transition:transform .1s ease-out}
${F} .dm-rdv .dm-b button:active{transform:scale(.97)}
.dm-ic{display:inline-flex!important;vertical-align:-2px;margin-left:5px;color:inherit;opacity:.75;flex:none}
.v9-av .v9-tx .dm-l{display:block;margin-top:3px;font:500 13px/1.3 Jost,system-ui,sans-serif;opacity:.8}`;
  document.head.appendChild(st);

  /* ---------- la fiche du rendez-vous ---------- */
  function fiche() {
    const f = document.querySelector("#E .feuille.eg-rdv"); if (!f || f.querySelector(".dm-rdv")) return;
    const b = f.querySelector("[data-a='encaisser'][data-id], [data-rv='modifier'][data-id], [data-id]"), r = b && rdvDe(b.dataset.id); if (!r) return;
    const box = f.querySelector(".fr-box") || f.querySelector(".fc"); if (!box) return;
    const a = String(r.adresse_domicile || "").trim(), fr = +r.frais_deplacement || 0, km = +r.domicile_km || 0;
    const c = document.createElement("div"); c.className = "dm-rdv";
    c.innerHTML = `<div class="dm-t">${MAISON}À domicile${km ? `<small>à ${km} km de ton salon</small>` : ""}</div>
      <p>${a ? esc(a) : "Adresse pas reçue : demande-la à ta cliente"}</p>
      ${fr ? `<p class="dm-fr">${r.prix == null ? `Frais de déplacement : ${eur(fr)}, à ajouter au prix` : `Dont ${eur(fr)} de déplacement, compris dans le prix`}</p>` : ""}
      ${a ? `<div class="dm-b"><button type="button" data-href="https://maps.apple.com/?daddr=${encodeURIComponent(a)}" data-neuf>Itinéraire</button><button type="button" data-dm-copie="${esc(a)}">Copier l’adresse</button></div>` : ""}`;
    if (box.classList.contains("fc")) box.appendChild(c); else box.parentNode.insertBefore(c, box);
  }
  document.addEventListener("click", e => { const c = e.target.closest && e.target.closest("[data-dm-copie]"); if (!c) return; e.stopPropagation();
    const a = c.dataset.dmCopie, ok = () => { try { dit("Adresse copiée ✓"); } catch (x) {} };
    try { navigator.clipboard.writeText(a).then(ok, () => {}); } catch (x) {} }, true);

  /* ---------- la petite maison à côté du prénom (Accueil, Demain, Planning Jour, réservations en ligne) ---------- */
  function maisons() {
    document.querySelectorAll("#E [data-rdv], .feuille [data-rdv]").forEach(el => {
      if (el.matches("button:not(.av-b), .cc-btn, .fi-lg")) return;
      const r = rdvDe(el.dataset.rdv); if (!r) return;
      if (el.matches(".av-b")) { if (!el.dataset.dm && el.hasAttribute("aria-label")) { el.dataset.dm = "1"; el.setAttribute("aria-label", el.getAttribute("aria-label") + ", à domicile"); } return; }
      const n = [...el.querySelectorAll("b")].find(x => !x.closest(".ap-quand,.ap-h,.dm-rdv")); if (!n || n.querySelector(".dm-ic")) return;
      /* juste après le prénom (avant « en ligne » et le reste), pour rester sur la même ligne */
      const tx = [...n.childNodes].find(x => x.nodeType === 3 && x.textContent.trim()), ic = document.createElement("span");
      ic.className = "dm-ic"; ic.setAttribute("role", "img"); ic.setAttribute("aria-label", "à domicile"); ic.innerHTML = MAISON;
      if (tx) tx.after(ic); else n.appendChild(ic);
      if (el.matches(".v9-av.eg-cl") && !el.classList.contains("eg-annul")) { const tx = el.querySelector(".v9-tx"); if (tx && !tx.querySelector(".dm-l")) tx.insertAdjacentHTML("beforeend", `<span class="dm-l">À domicile${ville(r.adresse_domicile) ? ", " + esc(ville(r.adresse_domicile)) : ""}</span>`); }
    });
  }

  window.__domicile = { bloc, centre };
  let t = 0; const tout = () => { demo(); fiche(); maisons(); };
  new MutationObserver(() => { cancelAnimationFrame(t); t = requestAnimationFrame(tout); }).observe(document.body, { childList: true, subtree: true });
  tout();
})();
