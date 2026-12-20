/* ===== 20/12 (Marie : « quand j'ai fini d'écrire le numéro de téléphone, il faut que directement ça aille sur le truc Instagram.
   Quand je finis d'écrire l'email […] quand j'appuie sur la flèche, il faut que ça me mette directement en mode anniversaire […]
   quand je finis d'écrire l'anniversaire […] le clavier, il se ferme automatiquement. […] son métier, une fois que j'appuie sur
   la flèche, il faut que ça ferme mon clavier ») =====
   Fiche cliente (Nouvelle fiche ET Modifier) : le clavier avance tout seul.
   1. Téléphone : dès que le numéro est complet (06 12 34 56 78, ou +33 6 12 34 56 78), le curseur passe à Instagram
      (ou à l'e-mail si la case Instagram n'est pas là). Seulement quand elle TAPE le dernier chiffre : effacer ou corriger ne saute pas.
      Les espaces du numéro ne comptent pas : on compte les chiffres.
   2. E-mail : la flèche ↵ du clavier va dans « JJ » de l'anniversaire (avant : elle fermait le clavier, app2.js CASES_CLI).
   3. Anniversaire : le 4e chiffre de l’année tapé, le clavier se ferme (s'il manque le jour ou le mois, on y va à la place).
   4. Sa vie, « Son métier » (Nouvelle fiche, retours-0512.js) : la flèche ↵ ferme le clavier (la suite, ce sont des Oui / Non).
   Écouté en « capture » sur document : passe AVANT la flèche de app2.js (qui fermait le clavier après l'e-mail). */
(function () {
  const vu = el => !!(el && el.offsetParent);
  const va = el => { el.focus({ preventScroll: false }); const n = (el.value || "").length; try { el.setSelectionRange(n, n); } catch (_) {} };
  const chiffres = v => (v || "").replace(/\D/g, "");
  /* numéro français complet : 10 chiffres commençant par 0, ou +33 / 0033 suivi de 9 chiffres */
  const complet = v => { const t = (v || "").trim(), c = chiffres(t);
    if (/^\+33/.test(t)) return c.length === 11;
    if (/^0033/.test(t)) return c.length === 13;
    if (/^\+/.test(t)) return false;          /* numéro étranger : on ne devine pas sa longueur */
    return c.length === 10 && c[0] === "0"; };
  const AVANT = new WeakMap();   /* nombre de chiffres avant la frappe, pour ne sauter qu'en avançant */

  document.addEventListener("focusin", e => { const t = e.target; if (t && t.id === "c-t") AVANT.set(t, chiffres(t.value).length); }, true);
  document.addEventListener("input", e => {
    const t = e.target; if (!t) return;
    /* 1. téléphone complet → Instagram */
    if (t.id === "c-t") {
      const n = chiffres(t.value).length, n0 = AVANT.has(t) ? AVANT.get(t) : n; AVANT.set(t, n);
      if (n <= n0 || !complet(t.value)) return;
      const fc = t.closest(".fc") || document, suiv = [fc.querySelector("#c-ig"), fc.querySelector("#c-e")].find(vu);
      if (suiv) setTimeout(() => { if (document.activeElement === t) va(suiv); }, 0);   /* après la mise en forme du numéro (espaces) */
      return;
    }
    /* 3. année complète → clavier fermé */
    if (t.classList && t.classList.contains("eg-a") && chiffres(t.value).length === 4) {
      const box = t.closest(".eg-dn"), j = box && box.querySelector(".eg-j"), m = box && box.querySelector(".eg-m");
      const manque = [j, m].find(x => x && !x.value);
      setTimeout(() => { if (document.activeElement !== t) return; if (manque) va(manque); else t.blur(); }, 0);
    }
  }, true);

  document.addEventListener("keydown", e => {
    if (e.key !== "Enter" || e.isComposing) return;
    const t = e.target; if (!t) return;
    /* 2. e-mail → anniversaire (JJ) */
    if (t.id === "c-e") {
      const fc = t.closest(".fc") || document, jj = fc.querySelector(".eg-dn .eg-j");
      if (!vu(jj)) return;                     /* pas de cases d'anniversaire : app2.js ferme le clavier comme avant */
      e.preventDefault(); e.stopImmediatePropagation();
      const m = fc.querySelector(".eg-dn .eg-m"), a = fc.querySelector(".eg-dn .eg-a");
      va([jj, m, a].find(x => x && !x.value) || jj);   /* la 1re case vide (si la date est déjà là : le jour) */
      return;
    }
    /* 4. Son métier → clavier fermé */
    if (t.id === "r5-metier") { e.preventDefault(); e.stopImmediatePropagation(); t.blur(); }
  }, true);
})();
