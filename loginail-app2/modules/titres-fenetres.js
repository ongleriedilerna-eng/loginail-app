/* ===== 19/12 · D344 (Marie : « rien s'ouvre pareil », puis « tu mets tout pareil ») =====
   TOUTES les fenêtres du bas ont LE MÊME titre : celui de « Réservations en ligne », « En attente d'une place », « Importer mes clientes ».
   · titre : General Sans (LoginailTitre) 700, 20 px, −0,02em, à gauche (aligné sur le contenu de sa fenêtre, comme la maquette), couleur nuit de la teinte
   · la phrase dessous (s'il y en a une) : Jost 400, 15 px, à gauche, gris de la teinte
   · la croix reste à droite (D248) : le titre s'arrête avant elle (jamais dessous)
   Concerné : « Mes notes » (17 px), « Fermer mon salon » (petites majuscules centrées), et les fenêtres restées à l'ancien titre
   (17 px centré : Modifier / Déplacer le rendez-vous, Mes infos légales, À relancer, Son prochain rendez-vous ?, la journée du Planning…).
   PAS concerné : la fiche cliente (prénom centré, h3.fi-nom, 18/12), la fenêtre d'un rendez-vous (en-tête de fiche : initiales,
   nom, téléphone, Appeler / Message — son h3 est dans .fiche-t, pas touché), les pages qui se poussent (Mes dispos, Personnaliser…),
   les ronds du haut, le menu Affichage, la hauteur des fenêtres (D344). Rien d'autre ne bouge : seulement le titre et sa phrase. */
(function () {
  if (document.getElementById("titres-fenetres-css")) return;
  /* le titre principal de la fenêtre : celui posé tout de suite dans la fenêtre (.fc > h3), ou dans l'en-tête de Mes notes / des réglages */
  const T = [
    "html body #E#E#E .feuille .fc>h3:not(.fi-nom)",
    "html body #E#E#E .feuille .fc>.nt>h3",
    "html body #E#E#E .feuille .fc>.v9sh>h3",
    "html body #E#E#E .feuille .fc>.v9s>.v9s-tete>h3"   /* En attente d'une place, Importer mes clientes : déjà comme ça, gardés pareils */
  ].join(",");
  /* sa phrase dessous */
  const S = [
    "html body #E#E#E .feuille .fc>h3:not(.fi-nom)+.sous",
    "html body #E#E#E .feuille .fc>.v9sh>h3+.v9sh-s"
  ].join(",");
  const st = document.createElement("style"); st.id = "titres-fenetres-css";
  st.textContent = `
${T}{font:700 20px/26px LoginailTitre,Jost,sans-serif!important;letter-spacing:-.02em!important;text-transform:none!important;font-style:normal!important;
  text-align:left!important;text-decoration:none!important;color:var(--n9-nuit,#1C2B4B)!important;white-space:normal!important;text-wrap:pretty;
  box-sizing:border-box!important;max-width:none!important}
${S}{font:400 15px/1.35 Jost,sans-serif!important;letter-spacing:0!important;text-transform:none!important;text-align:left!important;color:var(--n9-gris,#6E7A8E)!important}
/* « Fermer mon salon » (et « Une cliente a déjà rendez-vous », même fenêtre) : plus de majuscules centrées ; le titre s'arrête avant la croix */
html body #E#E#E.v9-cg .feuille .fc>h3.cg-t{margin-left:0!important;margin-right:0!important;padding:0 48px 0 0!important}
html body #E#E#E.v9-cg .feuille .fc>h3.cg-t+.v9cg-s{margin-left:0!important;margin-right:0!important;padding:0 48px 0 0!important}
/* « Prévenir tes clientes ? » (après Fermer mon salon) : même titre */
html body #E#E#E .feuille .fc>h3.fp-t{margin-left:0!important;margin-right:0!important;padding:0 48px 0 0!important}
/* « Mes notes » : le titre reste aligné sur ses notes (comme la maquette) ; il s'arrête avant la croix */
html body #E#E#E .feuille .fc>.nt>h3{padding-right:44px!important}
/* les fenêtres restées à l'ancien titre centré (fix-reglages lui laissait 40 px de chaque côté) */
html body #E#E#E .feuille .fc>h3.fx-h3c{padding-left:0!important;padding-right:48px!important}
`;
  document.head.appendChild(st);
})();
