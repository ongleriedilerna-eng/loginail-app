/* 29/11 (D161, Marie : « c'est uniquement le prénom des clientes quand on ouvre sa fiche cliente qui doit être changé »,
   avec l'écriture de NOVEMBRE de l'Agenda) : le NOM en haut de la fiche d'une cliente s'écrit comme le mois de l'Agenda
   (D148, complément) : Jost 500, CAPITALES, lettres espacées .16em, 19 px, couleur de l'appli.
   Le reste de la fiche (« Nouvelle cliente », titres des autres fenêtres) garde Literata italique (D149).
   Un nom trop long passe sur 2 lignes (classe .long posée par fiche.js), jamais coupé. */
(() => {
  const st = document.createElement("style");
  st.id = "fiche-nom";
  st.textContent =
    `html #E .feuille h3.fi-nom{font:500 19px/1.25 Jost,sans-serif!important;letter-spacing:.16em!important;text-transform:uppercase;color:var(--v-acc,#B5475E)!important;padding-top:4px}` +
    /* ce qui s'ajoute dans le titre (ex. « 1 lapin ») garde son écriture */
    `html #E .feuille h3.fi-nom > *{text-transform:none;letter-spacing:normal}`;
  document.head.appendChild(st);
})();
