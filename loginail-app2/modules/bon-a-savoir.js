/* ===== 08/12 (Marie : « Bon à savoir, il faut qu'elle puisse le changer dans Mon site : toilettes accessibles, parking ou non, etc. ;
   pareil pour Avant le rendez-vous ») =====
   Deux fenêtres de Mon site › Ce que voient tes clientes :
   - « Bon à savoir » : toilettes, accès fauteuil, parking, paiement, enfants, animaux → rangés dans son site (b.apropos, le même rangement que
     l'import Google), que la partie « Bon à savoir » du site lit déjà (pret.html, savoirListe).
   - « Avant le rendez-vous » : ses conseils (b.avantRdv), que la partie « Avant votre rendez-vous » du site lit déjà ; tout enlever la cache.
   Rien n'est obligatoire : une question sans réponse ne s'affiche pas comme une réponse sur son site. */
(function () {
  const lit = () => { let b = {}; try { b = JSON.parse(localStorage.getItem("loginail-brouillon")) || {}; } catch (_) {}
    const d = typeof S === "object" && S.site && S.site.donnees; return d && !b.nom ? Object.assign(JSON.parse(JSON.stringify(d)), b) : b; };
  const ecrit = b => { try { localStorage.setItem("loginail-brouillon", JSON.stringify(b)); return true; } catch (_) { return false; } };
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const X = typeof croix === "string" ? croix : "";
  /* les conseils de départ : les mêmes que ceux du site quand elle n'a rien changé (pret.html, AVANT_RDV) */
  const AVANT0 = ["Venez sans vernis ni semi-permanent, ou réservez une dépose en même temps.", "Ne coupez pas vos ongles avant une pose.", "Une allergie ? Dites-le-moi avant le rendez-vous.", "Une idée de modèle ? Envoyez-moi votre inspi en photo."];
  const MAX = 8;

  const st = document.createElement("style");
  st.textContent = `
#E .bs-q{margin-top:14px;text-align:left}#E .bs-q .lab{margin:0 2px 7px}
#E .bs-ch{display:flex;flex-wrap:wrap;gap:7px}
#E .bs-ch button{min-height:40px;padding:0 15px;border:1px solid rgba(30,28,27,.12);border-radius:999px;background:#fff;color:inherit;font:inherit;font-size:14px;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .18s,color .18s,border-color .18s,transform .12s}
#E .bs-ch button:active{transform:scale(.96)}
#E .bs-ch button.on{background:var(--v-acc,#1F2B40);border-color:transparent;color:#fff}
#E .bs-aide{margin:6px 2px 0;font-size:12px;line-height:1.4;color:var(--v-doux,#776D64);text-align:left}
#E .bs-av{display:flex;align-items:flex-start;gap:8px;margin-top:8px}
#E .bs-av i{flex:none;width:26px;height:26px;margin-top:9px;border-radius:50%;background:#fff;display:grid;place-items:center;font:500 12.5px Jost,sans-serif;font-style:normal}
#E .bs-av textarea{flex:1;min-width:0;min-height:44px;margin:0;padding:11px 12px;border:0;border-radius:14px;background:#fff;font:inherit;font-size:16px;line-height:1.35;color:inherit;resize:none;field-sizing:content}
#E .bs-av button{flex:none;width:36px;height:44px;border:0;background:none;color:var(--v-doux,#776D64);font-size:20px;cursor:pointer}
#E .bs-plus{display:block;width:100%;min-height:44px;margin-top:10px;border:1px dashed rgba(30,28,27,.25);border-radius:14px;background:none;color:inherit;font:inherit;font-size:14px;cursor:pointer}
#E .bs-plus[hidden]{display:none}
#E .fc:has([data-bs-sw]:not(.on)) .bs-liste{opacity:.4;pointer-events:none}
#E .bs-sws{margin-top:14px}#E .bs-sws .ligne{min-height:52px}
#E .bs-ex{display:flex;align-items:flex-start;gap:8px;margin-top:8px}#E .bs-ex textarea{flex:1;min-width:0;min-height:44px;margin:0;padding:11px 12px;border:0;border-radius:14px;background:#fff;font:inherit;font-size:16px;line-height:1.35;color:inherit;resize:none;field-sizing:content}#E .bs-ex button{flex:none;width:36px;height:44px;border:0;background:none;color:var(--v-doux,#776D64);font-size:20px;cursor:pointer}
@media (prefers-reduced-motion:reduce){#E .bs-ch button{transition:none}}`;
  document.head.appendChild(st);

  /* une question : des boutons ; un seul choix (toucher le choix déjà pris l'enlève), ou plusieurs si multi */
  const q = (cle, titre, choix, pris, multi, aide) => `<div class="bs-q"><div class="lab">${titre}</div>
    <div class="bs-ch" data-bs="${cle}"${multi ? " data-bs-multi" : ""}>${choix.map(([v, t]) => `<button type="button" data-v="${v}" class="${pris.includes(v) ? "on" : ""}" aria-pressed="${pris.includes(v)}">${t}</button>`).join("")}</div>${aide ? `<div class="bs-aide">${aide}</div>` : ""}</div>`;
  const MAXEX = 6;
  /* 09/12 (Marie : « toilettes, enfants et animaux en mode on ou off ») : un interrupteur, comme ailleurs dans l'appli */
  const sw = (cle, t, on) => `<div class="ligne"><div class="t">${t}</div><button type="button" class="sw${on ? " on" : ""}" data-bs-on="${cle}" role="switch" aria-checked="${on}" aria-label="${t}"></button></div>`;
  /* 09/12 (Marie : « qu'elle puisse écrire des choses en plus ») : des lignes libres, ajoutées sous les autres sur son site */
  const ligneEx = t => `<div class="bs-ex"><textarea data-bs-ex rows="1" maxlength="90" placeholder="Une chose à savoir" aria-label="Une chose à savoir en plus">${esc(t)}</textarea><button type="button" data-bs-exmoins aria-label="Enlever cette ligne">×</button></div>`;
  const ouiNon = v => v === true ? ["oui"] : v === false ? ["non"] : [];
  const ON = [["oui", "Oui"], ["non", "Non"]];

  MSF["ms-savoir"] = () => {
    const b0 = lit(), A = b0.apropos || {}, P = A.parking || {}, PA = A.paiement || {}, AC = A.accessibilite || {};
    const park = P.aucun ? "aucun" : P.freeParkingLot || P.freeGarageParking ? "gratuit" : P.freeStreetParking ? "rue" : (P.paidParkingLot || P.paidGarageParking || P.paidStreetParking) ? "payant" : "";
    const paie = [(PA.acceptsCreditCards || PA.acceptsDebitCards) && "carte", PA.acceptsNfc && "nfc", (PA.acceptsCash || PA.acceptsCashOnly) && "especes"].filter(Boolean);
    return X + `<h3>Bon à savoir</h3><div class="sous">Ce que ta cliente lit sur ton site avant de venir</div>
      <div class="liste bs-sws">${sw("toilettes", "Toilettes sur place", A.toilettes === true)}${sw("enfants", "Enfants bienvenus", A.enfants === true)}${sw("animaux", "Animaux bienvenus", A.animaux === true)}</div>
      ${q("fauteuil", "Entrée accessible en fauteuil roulant", ON, ouiNon(AC.wheelchairAccessibleEntrance))}
      ${q("parking", "Pour se garer", [["gratuit", "Parking gratuit"], ["rue", "Gratuit dans la rue"], ["payant", "Payant à côté"], ["aucun", "Pas de parking"]], park ? [park] : [])}
      ${q("paiement", "Paiement accepté", [["carte", "Carte bancaire"], ["nfc", "Sans contact"], ["especes", "Espèces"]], paie, true, "Plusieurs choix possibles.")}
      <div class="bs-q"><div class="lab">En plus <small>facultatif</small></div>
        <div class="bs-exs">${(Array.isArray(b0.savoirPlus) ? b0.savoirPlus : []).map(ligneEx).join("")}<button type="button" class="bs-plus" data-bs-explus${(b0.savoirPlus || []).length >= MAXEX ? " hidden" : ""}>+ Écrire autre chose</button></div>
        <div class="bs-aide">Par exemple : « Outils stérilisés, limes à usage unique » ou « Thé et café offerts ». Tes clientes le lisent au « vous ».</div></div>
      <div class="liste" style="margin-top:14px"><div class="ligne" data-a="ms-bon"><div class="t">Acompte, retard, annulation<span>Aussi dans « Bon à savoir » sur ton site</span></div><span class="fl">›</span></div></div>
      <button class="btn" data-bs-ok="savoir" style="width:100%;margin-top:14px">Enregistrer</button>`;
  };

  const ligneAvant = (t, i) => `<div class="bs-av"><i>${i + 1}</i><textarea data-bs-av rows="1" maxlength="140" placeholder="Un conseil pour ta cliente" aria-label="Conseil ${i + 1}">${esc(t)}</textarea><button type="button" data-bs-moins aria-label="Enlever ce conseil">×</button></div>`;
  MSF["ms-avant"] = () => {
    const b = lit(), l = Array.isArray(b.avantRdv) ? b.avantRdv : AVANT0, on = !Array.isArray(b.avantRdv) || b.avantRdv.length > 0;
    const liste = l.length ? l : AVANT0;
    return X + `<h3>Avant le rendez-vous</h3><div class="sous">Tes conseils, sur ton site, pour que ta cliente arrive prête</div>
      <div class="liste" style="margin-top:12px"><div class="ligne"><div class="t">Montrer sur mon site<span>« Avant votre rendez-vous », sous « Première visite ? »</span></div><button class="sw${on ? " on" : ""}" data-bs-sw aria-label="Montrer sur mon site"></button></div></div>
      <div class="bs-liste">${liste.map(ligneAvant).join("")}<button type="button" class="bs-plus" data-bs-plus${liste.length >= MAX ? " hidden" : ""}>+ Ajouter un conseil</button></div>
      <div class="bs-aide">Tes clientes lisent ces lignes au « vous ».</div>
      <button class="btn" data-bs-ok="avant" style="width:100%;margin-top:14px">Enregistrer</button>`;
  };

  const renumerote = fc => { fc.querySelectorAll(".bs-av i").forEach((x, i) => { x.textContent = i + 1; }); const p = fc.querySelector("[data-bs-plus]"); if (p) p.hidden = fc.querySelectorAll(".bs-av").length >= MAX; };
  const toast = (e, t) => { const z = e && e.querySelector(".toast"); if (!z) return; z.textContent = t; z.classList.add("on"); clearTimeout(z._t); z._t = setTimeout(() => z.classList.remove("on"), 1900); };
  /* après l'enregistrement : l'écran Mon site et l'aperçu se remettent à jour (comme contenu.js) */
  const apres = (e, t) => { document.querySelectorAll('.vue.on[data-p="si"]').forEach(vu => { const y = vu.scrollTop; vu.innerHTML = VUES.si(); vu.scrollTop = y; });
    document.querySelectorAll(".ms2-apercu iframe").forEach(f => { f.src = "loginail-creer/pret.html?public&appli=" + Date.now(); });
    if (e) e.classList.remove("fe"); toast(e, t); };

  document.addEventListener("click", ev => {
    const t = ev.target; if (!t.closest) return;
    const c = t.closest("[data-bs] button"); if (c) { ev.stopPropagation(); const g = c.parentElement, multi = g.hasAttribute("data-bs-multi"), on = !c.classList.contains("on");
      if (!multi) g.querySelectorAll("button").forEach(x => { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); });
      c.classList.toggle("on", on); c.setAttribute("aria-pressed", String(on)); g.dataset.touche = "1"; return; }
    const sw = t.closest("[data-bs-sw],[data-bs-on]"); if (sw) { ev.stopPropagation(); sw.classList.toggle("on"); sw.setAttribute("aria-checked", String(sw.classList.contains("on"))); return; }
    const fc = t.closest(".fc");
    if (t.closest("[data-bs-plus]")) { ev.stopPropagation(); const p = t.closest("[data-bs-plus]"); p.insertAdjacentHTML("beforebegin", ligneAvant("", 0)); renumerote(fc); const z = p.previousElementSibling.querySelector("textarea"); z.focus(); return; }
    if (t.closest("[data-bs-explus]")) { ev.stopPropagation(); const p = t.closest("[data-bs-explus]"); p.insertAdjacentHTML("beforebegin", ligneEx("")); p.hidden = fc.querySelectorAll(".bs-ex").length >= MAXEX; p.previousElementSibling.querySelector("textarea").focus(); return; }
    const mx = t.closest("[data-bs-exmoins]"); if (mx) { ev.stopPropagation(); mx.closest(".bs-ex").remove(); const p = fc.querySelector("[data-bs-explus]"); if (p) p.hidden = false; return; }
    const m = t.closest("[data-bs-moins]"); if (m) { ev.stopPropagation(); m.closest(".bs-av").remove(); renumerote(fc); return; }
    const ok = t.closest("[data-bs-ok]"); if (!ok || !fc) return; ev.stopPropagation();
    const e = ok.closest(".ecran"), b = lit();
    if (ok.dataset.bsOk === "savoir") {
      const A = Object.assign({}, b.apropos || {}), val = k => { const g = fc.querySelector(`[data-bs="${k}"]`); return g ? [...g.querySelectorAll("button.on")].map(x => x.dataset.v) : []; };
      const touche = k => { const g = fc.querySelector(`[data-bs="${k}"]`); return g && g.dataset.touche; };
      const yn = k => { const v = val(k)[0]; return v === "oui" ? true : v === "non" ? false : null; };
      const pose = (o, k, v) => { if (v == null) delete o[k]; else o[k] = v; };
      ["toilettes", "enfants", "animaux"].forEach(k => { const x = fc.querySelector(`[data-bs-on="${k}"]`); if (x) A[k] = x.classList.contains("on"); });
      b.savoirPlus = [...fc.querySelectorAll("[data-bs-ex]")].map(x => x.value.replace(/\s+/g, " ").trim()).filter(Boolean).slice(0, MAXEX);
      const AC = Object.assign({}, A.accessibilite || {}); pose(AC, "wheelchairAccessibleEntrance", yn("fauteuil")); A.accessibilite = AC;
      /* le parking et le paiement : on ne réécrit que ce qu'elle a touché (l'import Google peut en savoir plus, par exemple « parking couvert ») */
      if (touche("parking")) { const p = val("parking")[0]; A.parking = p === "gratuit" ? { freeParkingLot: true } : p === "rue" ? { freeStreetParking: true } : p === "payant" ? { paidParkingLot: true } : p === "aucun" ? { aucun: true } : {}; }
      if (touche("paiement")) { const p = val("paiement"), carte = p.includes("carte"), nfc = p.includes("nfc"), esp = p.includes("especes");
        A.paiement = { acceptsCreditCards: carte, acceptsDebitCards: carte, acceptsNfc: nfc, acceptsCash: esp, acceptsCashOnly: esp && !carte && !nfc }; }
      b.apropos = A;
    } else {
      const l = [...fc.querySelectorAll("[data-bs-av]")].map(x => x.value.replace(/\s+/g, " ").trim()).filter(Boolean).slice(0, MAX);
      b.avantRdv = fc.querySelector("[data-bs-sw]").classList.contains("on") ? l : [];
    }
    if (!ecrit(b)) return; apres(e, "Enregistré ✓ · ton site est à jour");
  }, true);
})();
