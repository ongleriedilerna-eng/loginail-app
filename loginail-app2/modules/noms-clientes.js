/* 29/11 (D161, Marie : « le nom des clientes, faut que ce soit cette typo » en montrant le titre de la fiche « Agathe Nicolas »)
   Partout où le NOM d'une cliente est posé seul (liste, Accueil, Agenda jour/semaine, fiche d'un rendez-vous, cartes),
   il s'écrit en Literata italique 650, comme le titre des fiches (D149). La taille de chaque endroit ne change pas.
   Ce qui est écrit à côté du nom dans la même case (heure, prestation, « en ligne »…) reste en Jost.
   Pas touché : les noms dans une phrase (« C'est l'anniversaire de Clara ») et les suggestions de recherche. */
(() => {
  const NOMS = [
    ".cli .t > b",                 // Clientes : la liste
    ".v-liste .v-t", ".v-cli > div", ".v-maint > div",   // Accueil : rendez-vous du jour, prochaine, en ce moment
    ".noire .nom",                 // Accueil (ancienne carte noire)
    ".rv2-p > b",                  // Accueil : elles reviennent
    ".avg-l:not(:has([data-av=reg])) > div", // Accueil : avis Google (pas la ligne « Ajoute d'abord le lien »)
    ".su-lg > div",                // Accueil : pas venues depuis
    ".rdv .t > b",                 // Agenda : liste du jour
    ".pr > b",                     // Agenda : grille du jour
    ".av-b .av-n:not(.av-p)",      // Agenda : semaine
    ".rv-cl > b",                  // Rendez-vous : la cliente choisie
    ".tx > b",                     // Ajout rapide
    ".dr-l span > b",              // Durées des rendez-vous
    "button.n",                    // Ce qu'elles te doivent
    ".ep-nom"                      // Menu d'une cliente épinglée
  ];
  /* ce qui est dans la même case que le nom et doit rester en Jost */
  const DEDANS = ["small", "span", "em", "strong"];
  const sel = l => l.map(s => "html #E " + s).join(",");
  const st = document.createElement("style");
  st.id = "noms-clientes";
  st.textContent =
    `${sel(NOMS)}{font-family:'Literata Italique',Georgia,serif!important;font-weight:650!important;font-style:normal!important;letter-spacing:-.01em!important;text-transform:none!important}` +
    `${sel(NOMS.flatMap(n => DEDANS.map(d => n + " " + d)))}{font-family:Jost,sans-serif!important}` +
    `${sel(NOMS.map(n => n + " small"))}{font-weight:400!important;letter-spacing:normal!important}`;
  document.head.appendChild(st);
})();
