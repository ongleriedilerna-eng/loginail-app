/* ===== 19/12 (D345, Marie : « un formulaire pour une fille qui aurait les ongles rongés », puis « La B, le message ») =====
   Maquette validée : http://192.168.1.13:8792/ongles-1912.html (code : docs/preuves/ongles-resa-1912/maquette/).
   En réservant sur le site, la cliente peut répondre « Vos ongles aujourd'hui » (4 choix) et laisser « Un mot pour la prothésiste ».
   Le serveur les range sur le rendez-vous (sql/77 : rendez_vous.ongles, rendez_vous.mot_cliente) ; l'appli les lit déjà (select *).
   · Planning (vue Jour) : ses réponses en petit, en bas du rendez-vous ou à côté du nom s'il est court (« Rongés, pose à retirer »).
     3 jours et Semaine : les rendez-vous sont trop petits, rien ne s'ajoute à l'écran.
   · Réservations en ligne (la cloche) : une ligne sous la date (« Rongés, pose à retirer, et un mot pour toi »).
   · Fiche du RENDEZ-VOUS seulement (pas la fiche cliente) : une bulle « comme un message » sous « Son modèle » (order 26),
     réponses en gras, sa phrase telle quelle, puis « Écrit par … en réservant sur ton site ».
   Tant que sql/77 n'est pas lancé, les colonnes n'existent pas : rien ne s'affiche, rien ne casse.
   Chargé APRÈS photo-modele.js ; ne touche à aucun autre fichier. */
(function () {
  let DEMO = false; try { DEMO = localStorage.getItem("loginail-demo") === "1"; } catch (e) {}
  /* les rendez-vous de la semaine et de la cloche sont lus en entier ; S.tous (visites) n'a pas ces colonnes : on le lit en dernier */
  const listes = () => { try { return [S.rdv || [], S.cloche || [], S.tous || []]; } catch (e) { return []; } };
  const rdvDe = id => { for (const L of listes()) { const r = L.find(x => String(x.id) === String(id)); if (r && (r.ongles || r.mot_cliente)) return r; } return null; };
  const aDit = r => !!(r && ((Array.isArray(r.ongles) && r.ongles.length) || (r.mot_cliente && String(r.mot_cliente).trim())));

  /* démo (app.loginail.fr sans compte) : le prochain rendez-vous pris en ligne qui n'a pas de photo a des réponses d'exemple */
  let demoFait = false;
  const demo = () => { if (!DEMO || demoFait) return; const T = [].concat(...listes()); if (!T.length) return;
    const now = new Date().toISOString(), r = T.filter(r => r.source === "en_ligne" && r.statut === "prevu" && r.cliente_id && r.debut > now && !r.photo_modele).sort((a, b) => a.debut.localeCompare(b.debut))[0];
    if (!r) return; demoFait = true;
    T.filter(x => x.id === r.id).forEach(x => { x.ongles = ["Rongés", "Une pose à retirer"]; x.mot_cliente = "Je me ronge les ongles depuis toujours, j'aimerais arrêter. Je viens avec un gel fait ailleurs."; }); };

  const phrase = O => O.map((o, k) => k ? o.toLowerCase() : o).join(", ");
  const court = O => phrase(O).replace("une pose à retirer", "pose à retirer");
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const O = r => Array.isArray(r.ongles) ? r.ongles : [];

  const F = "html.v9 body #E .feuille.eg-rdv";
  const st = document.createElement("style"); st.id = "ongles-rdv-css";
  st.textContent = `
html body #E .vue[data-p="ag"] .pr .og-p{display:block;order:99;margin-top:1px;font:500 11.5px/1.2 Jost,system-ui,sans-serif;color:#8A3B2E;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html body #E .vue[data-p="ag"] .pr .og-p.og-in{display:inline;margin:0 0 0 8px}
.v9-av .v9-tx .og-l{display:block;margin-top:3px;font:500 13px/1.3 Jost,system-ui,sans-serif;color:#8A3B2E}
${F} .og-f{order:26!important;display:block;width:100%;box-sizing:border-box;margin:0;padding:14px 14px 12px;border-radius:18px;background:#fff;color:var(--n9-nuit,#1C2B4B);text-align:left}
${F} .og-f .og-bul{padding:11px 14px;border-radius:18px 18px 18px 6px;background:var(--n9-fond,#EEF3F8);font:400 15.5px/1.42 Jost,system-ui,sans-serif;overflow-wrap:anywhere;white-space:pre-line}
${F} .og-f .og-bul b{display:block;font-weight:600}
${F} .og-f .og-bul b+span{display:block;margin-top:4px}
${F} .og-f .og-qui{display:block;margin:8px 4px 0;font:400 12.5px/1.3 Jost,system-ui,sans-serif;color:var(--n9-gris,#6B7A90)}`;
  document.head.appendChild(st);

  function planning() {
    document.querySelectorAll('#E .vue[data-p="ag"] .pr[data-rdv]').forEach(p => { if (p.querySelector(".og-p")) return;
      const r = rdvDe(p.dataset.rdv); if (!r || !O(r).length) return;
      const s = document.createElement("small"); s.className = "og-p"; s.textContent = court(O(r));
      /* une ligne de plus, en bas du rendez-vous, s'il y a la place ; sinon à côté du nom (rendez-vous court, Semaine…) */
      const nom = p.querySelector("b"); p.appendChild(s);
      /* les lignes du rendez-vous se tassent au lieu de déborder : on additionne leurs hauteurs normales */
      const lh = e => { const c = getComputedStyle(e); return c.display === "none" ? 0 : (parseFloat(c.lineHeight) || parseFloat(c.fontSize) * 1.2) + (parseFloat(c.marginTop) || 0); };
      const cp = getComputedStyle(p), lignes = [...p.querySelectorAll(":scope>b,:scope>span>*,:scope>.og-p")].reduce((t, e) => t + lh(e), 0);
      if (nom && (p.classList.contains("v-une") || lignes + (parseFloat(cp.paddingTop) || 0) + (parseFloat(cp.paddingBottom) || 0) > p.clientHeight + 1)) { s.classList.add("og-in"); nom.appendChild(s); } });
  }
  /* 3 jours et Semaine : les rendez-vous sont trop petits pour une ligne de plus ; on la donne seulement à la lecture d'écran */
  function petitsBlocs() {
    document.querySelectorAll('#E .vue[data-p="ag"] .av-b[data-rdv][aria-label]').forEach(p => { if (p.dataset.og) return;
      const r = rdvDe(p.dataset.rdv); if (!r || !O(r).length) return;
      p.dataset.og = "1"; p.setAttribute("aria-label", p.getAttribute("aria-label") + ", " + court(O(r))); });
  }
  function cloche() {
    document.querySelectorAll(".feuille .v9-av.eg-cl[data-rdv] .v9-tx").forEach(tx => { if (tx.querySelector(".og-l")) return;
      const av = tx.closest("[data-rdv]"); if (!av || av.classList.contains("eg-annul")) return;
      const r = rdvDe(av.dataset.rdv); if (!aDit(r)) return;
      const o = O(r).length ? court(O(r)) : "", m = r.mot_cliente && String(r.mot_cliente).trim();
      const s = document.createElement("span"); s.className = "og-l"; s.textContent = o && m ? o + ", et un mot pour toi" : o || "Un mot pour toi";
      tx.appendChild(s); });
  }
  function fiche() {
    const f = document.querySelector("#E .feuille.eg-rdv"); if (!f || f.querySelector(".og-f")) return;
    const b = f.querySelector("[data-a='encaisser'][data-id], [data-rv='modifier'][data-id], [data-id]"), r = b && rdvDe(b.dataset.id);
    if (!aDit(r)) return;
    const box = f.querySelector(".fr-box"); if (!box) return;
    const prenom = (r.clientes && r.clientes.prenom) || "ta cliente", m = r.mot_cliente && String(r.mot_cliente).trim();
    const c = document.createElement("div"); c.className = "og-f";
    c.innerHTML = `<div class="og-bul">${O(r).length ? `<b>${esc(phrase(O(r)))}</b>` : ""}${m ? `<span>${esc(m)}</span>` : ""}</div><small class="og-qui">Écrit par ${esc(prenom)} en réservant sur ton site</small>`;
    box.parentNode.insertBefore(c, box);
  }
  let t = 0; const tout = () => { demo(); planning(); petitsBlocs(); cloche(); fiche(); };
  new MutationObserver(() => { cancelAnimationFrame(t); t = requestAnimationFrame(tout); }).observe(document.body, { childList: true, subtree: true });
  tout();
})();
