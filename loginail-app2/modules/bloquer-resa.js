/* ===== 09/12 (Marie, captures « Bloquer la réservation en ligne » + « Reçoit vos campagnes email » : « Oui, les 2 ») =====
   Fiche cliente › Modifier (le crayon) : sous « SMS pour son anniversaire », un interrupteur « Bloquer la réservation en ligne ».
   · Il s'enregistre tout de suite (comme les interrupteurs de Réglages), sans attendre « Enregistrer ».
   · Le serveur refuse ensuite toute réservation EN LIGNE avec ce numéro (sql/52-cliente-bloquee.sql) ;
     la cliente voit « La réservation n'a pas marché. Réessayez, ou appelez le salon. ». La pro, elle, peut toujours lui noter un rendez-vous.
   · Sur la fiche, sous son nom : « Réservation en ligne bloquée », pour s'en souvenir.
   Le 2e interrupteur des captures (campagnes e-mail) existe déjà chez nous sous la forme « SMS pour son anniversaire » (le seul message
   commercial que Loginail envoie, D8 : pas de campagnes) ; on lui ajoute seulement la phrase « Les rappels de rendez-vous partent toujours ». */
(function () {
  const ETAT = { id: null };
  const cli = id => (S.clientes || []).find(x => x.id === id);
  const st = document.createElement("style");
  st.textContent = `#E .fc .fi-haut .fi-g .bq-fi{display:block;margin-top:3px;font:500 13.5px/1.3 Jost,sans-serif!important;color:#A04A4A!important}
#E .fc .v9m-ok.bq-ok .eg-t small{white-space:normal}`;
  document.head.appendChild(st);

  /* Modifier : la ligne avec son interrupteur (même habillage que celle de l'anniversaire : .v9m-l.v9m-ok) */
  function modifier(fc) {
    const ok = fc.querySelector('[data-a="cli-ok"]'), id = ok && ok.dataset.id; if (!id) return;   /* nouvelle fiche : rien à bloquer encore */
    const an = fc.querySelector(".v9m-ok:not(.bq-ok)");
    if (an) { const s = an.querySelector(".eg-t small"); if (s && !s.dataset.bq) { s.dataset.bq = "1"; s.textContent = "Accord donné pour le recevoir. Les rappels de rendez-vous partent toujours."; } }
    if (fc.querySelector(".bq-ok")) return;
    const f = fc.querySelector(".form[data-v9m]"); if (!f) return;
    const c = cli(id) || {}, on = !!c.resa_bloquee;
    const g = document.createElement("div"); g.className = "v9m-g";
    g.innerHTML = `<div class="v9m-l v9m-ok bq-ok" data-bq-id="${id}"><span class="eg-t">Bloquer la réservation en ligne<small>Plus de réservation sur ton site avec ce numéro. Utile après plusieurs absences.</small></span><span class="v9l-sw"><button type="button" class="sw${on ? " on" : ""}" role="switch" aria-checked="${on}" aria-label="Bloquer la réservation en ligne" data-bq="sw"></button></span></div>`;
    const ancre = an && an.closest(".v9m-g");
    if (ancre && ancre.parentNode === f) ancre.after(g); else f.appendChild(g);
  }

  /* la fiche : « Réservation en ligne bloquée » sous le numéro */
  function fiche(fc) {
    const g = fc.querySelector(".fi-haut .fi-g"); if (!g) return;
    const id = typeof window.__ficheId === "function" ? window.__ficheId() : null, c = id && cli(id), on = !!(c && c.resa_bloquee);
    const m = g.querySelector(".bq-fi");
    if (on && !m) g.insertAdjacentHTML("beforeend", `<span class="bq-fi">Réservation en ligne bloquée</span>`);
    else if (!on && m) m.remove();
  }

  /* la boîte .fc sert à toutes les fenêtres et garde sa classe v9-mod : on regarde ce qu'elle contient (#c-p = le formulaire) */
  const passe = () => { const fc = E.querySelector(".feuille .fc"); if (!fc) return; if (fc.querySelector("#c-p")) { if (fc.classList.contains("v9-mod")) modifier(fc); } else fiche(fc); };
  new MutationObserver(() => requestAnimationFrame(passe)).observe(E, { childList: true, subtree: true });

  /* toucher la ligne ou l'interrupteur : enregistré tout de suite */
  document.addEventListener("click", async e => {
    const l = e.target.closest && e.target.closest(".bq-ok"); if (!l) return; e.preventDefault(); e.stopPropagation();
    const sw = l.querySelector('[data-bq="sw"]'), id = l.dataset.bqId, c = cli(id); if (!sw || !c || sw.disabled) return;
    const on = !sw.classList.contains("on");
    sw.disabled = true; sw.classList.toggle("on", on); sw.setAttribute("aria-checked", on);
    if (window.tic) try { tic("choix"); } catch (_) {}
    const { error } = await sb.from("clientes").update({ resa_bloquee: on }).eq("id", id);
    sw.disabled = false;
    if (error) { sw.classList.toggle("on", !on); sw.setAttribute("aria-checked", !on);
      return dit(/resa_bloquee/.test(error.message || "") ? "Pas encore disponible : réessaie après la mise à jour" : "Oups, ça n’a pas marché. Réessaie."); }
    c.resa_bloquee = on;
    dit(on ? "Réservation en ligne bloquée ✓" : "Réservation en ligne rouverte ✓");
  }, true);
})();
