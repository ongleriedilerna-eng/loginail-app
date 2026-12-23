/* ===== 09/12 soir · RÉGLAGES COMME L'IPHONE : UN SEUL INTERRUPTEUR VISIBLE =====
   Marie : « les boutons il faut les laisser visibles uniquement pour Mon fond en haut, car sur Apple il n'y a que le mode avion qui est visible dans les réglages ».
   Chaque autre ligne à interrupteur devient : nom + valeur (« Oui », « Non », ou le montant de l'acompte) + flèche.
   La toucher ouvre une fenêtre du bas avec l'interrupteur et ses réglages rattachés (ex. Acompte : interrupteur + « Montant de l'acompte »).
   Les interrupteurs gardent leurs data-… : mêmes clics, mêmes enregistrements qu'avant.
   Chargé après egal-site-reglages.js (qui pose l'interrupteur de la carte de fidélité), avant fix-planning.js. */
(function () {
  if (!document.documentElement.classList.contains("v9") || typeof VUES === "undefined" || !window.V9FEN) return;
  const FEN = window.V9FEN;
  const CHEV = '<svg class="v9l-chev" width="9" height="15" viewBox="0 0 9 15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 1.5l6 6-6 6"/></svg>';
  const B = () => { try { return (typeof brouillon === "function" && brouillon()) || (S.site && S.site.donnees) || {}; } catch (x) { return {}; } };
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const cle = sw => { const a = [...sw.attributes].find(x => x.name.startsWith("data-")); return "fl-" + (a ? (a.value || a.name).replace(/[^a-z0-9-]/gi, "") : "x"); };
  /* 19/12 (Marie, D347) : une phrase sous le titre de certaines fenêtres, pour dire ce que fait l'interrupteur */
  const SOUS_T = { "fl-anniv": "Seulement pour tes clientes fidèles : celles qui ont rendez-vous le mois de leur anniversaire.",
    "fl-ecran": "Ta cliente du moment et le temps qui reste, sans déverrouiller ton iPhone.",
    /* 23/12 (tour « plus intuitive ») : ces deux fenêtres n'avaient qu'un interrupteur, sans un mot */
    "fl-ag-hor": "Allumé : ton Planning montre tes heures d’ouverture. Éteint : il va de 8 h à 20 h.",
    "fl-re-sw": "La date de ta déclaration, quelques jours avant." };
  const re0 = VUES.re;
  VUES.re = () => {
    const h = re0(), t = document.createElement("template"); t.innerHTML = h;
    const f = t.content; if (!f.querySelector(".v9l")) return h;
    [...f.querySelectorAll(".v9l")].forEach(l => {
      const sw = l.querySelector(".v9l-sw .sw, button.sw"); if (!sw || sw.hasAttribute("data-v-ban")) return;   /* « Mon fond en haut » garde son interrupteur */
      const on = sw.classList.contains("on");
      let val = on ? "Oui" : "Non";
      if (sw.dataset.proSw === "acompte" && on) { const r = B().regles || {}; val = r.acompte === false ? "Non" : (r.montant || "15 €"); }
      const titre = (l.querySelector(".v9l-txt b") || l).textContent.trim();
      /* la ligne qui s'affiche : nom, valeur, flèche */
      const n = l.cloneNode(true); n.classList.remove("fixe");
      const s = n.querySelector(".v9l-txt span"); if (s) s.remove();
      const zone = n.querySelector(".v9l-sw") || n.querySelector("button.sw");
      zone.outerHTML = `<span class="v9l-val">${esc(val)}</span>${CHEV}`;
      if (!n.hasAttribute("data-v9f")) {
        /* la fenêtre : l'interrupteur + les lignes rattachées qui le suivaient */
        const k = cle(sw), sous = [];
        let x = l.nextElementSibling; while (x && x.classList.contains("v9l-sous")) { sous.push(x); x = x.nextElementSibling; }
        const dedans = l.cloneNode(true), sp = dedans.querySelector(".v9l-txt span"); if (sp) sp.remove();
        FEN[k] = [titre, SOUS_T[k] || "", `<div class="v9l-liste">${dedans.outerHTML}${sous.map(y => { y.classList.remove("v9l-sous"); const o = y.outerHTML; return o; }).join("")}</div>`];
        sous.forEach(y => y.remove());
        n.setAttribute("data-v9f", k);
      }
      n.setAttribute("role", "button");
      l.replaceWith(n);
    });
    /* 09/12 soir (Marie : « enlève tous les trucs qui sont écrits en grisé », « sauf Besoin d'aide à la limite ? » → on enlève tout, comme l'iPhone) :
       plus aucune petite phrase grise sous le nom des lignes ; à droite, seulement la valeur utile (6 jours, Oui, 15 €…) et la flèche. */
    f.querySelectorAll(".v9l .v9l-txt > span").forEach(s => s.remove());
    const d = document.createElement("div"); d.appendChild(f); return d.innerHTML;
  };
  /* 09/12 soir (Marie : « la même chose pour Avant le rendez-vous, Bon à savoir, et tout le reste ») : Mon site, plus aucune petite phrase grise
     sous le nom des lignes (l'adresse du site reste écrite en haut, sous l'image du site ; « En ligne / Brouillon » en haut reste). */
  const si0 = VUES.si;
  VUES.si = () => {
    const h = si0(), t = document.createElement("template"); t.innerHTML = h;
    const f = t.content, g = f.querySelectorAll(".v9l .v9l-txt > span"); if (!g.length) return h;
    g.forEach(s => s.remove());
    const d = document.createElement("div"); d.appendChild(f); return d.innerHTML;
  };
})();
