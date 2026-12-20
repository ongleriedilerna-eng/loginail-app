/* ===== 02/12 nuit (D199) · LA NOUVELLE ÉCRITURE SEULE (Marie : « met uniquement en ligne notre nouvelle typographie ») =====
   Chargé EN DERNIER. Ne change QUE l'écriture, pas les couleurs (elles restent celles choisies par la pro) :
   - titres en LoginailTitre = General Sans 700 depuis le 03/12, D202 (voir polices.css ; avant : Unbounded), plus petits : titre du haut 18 px partout (même taille sur tous les onglets), sur une ligne, sans 2e mot en couleur ;
   - titres des fenêtres 17 px ; heure en grand d'un rendez-vous en LoginailTitre ; chiffres et lettres des ronds en Jost 500.
   20/12 (D368) : le chiffre de « Ta déclaration URSSAF » (.urs-gros) n'est plus dans la liste Jost 500 : il prend l'écriture des titres, comme « Ma caisse ».
   Repris tel quel de la version Ciel (branche produit/ciel-0212, ciel.js), sans le jaune ni le logo. */
(function () {
  const css = `
#E .v-haut h1,#E .v-haut .tete h1,#E h1,#E h2{letter-spacing:-.02em}
/* 02/12 nuit (Marie : « toutes les écritures doivent avoir la même taille […] Réglages, c'est énorme ») : UNE taille pour TOUS les titres du haut,
   Accueil, Planning, Clientes, Mon site, Réglages (avant, plus-fin.js forçait 34 px sur Clientes, Mon site, Réglages) */
html body #E .vue[data-p] .v-haut .tete h1,#E .tete h1{font-family:LoginailTitre,Jost,sans-serif!important;font-weight:650!important;font-size:18px!important;letter-spacing:-.01em!important;line-height:1.15!important;white-space:nowrap;color:var(--v-encre)!important}
#E .tete h1 em{color:inherit!important;-webkit-text-fill-color:currentColor;font-style:normal}
/* la date de l'Accueil : même taille que les autres ; si elle ne tient pas sur une ligne (date longue, petit téléphone), « 27 septembre » passe dessous */
html body #E .vue[data-p] .v-haut-acc .tete h1{font-size:18px!important;white-space:normal!important}
#E .v-haut-acc .tete h1 em{white-space:nowrap}
/* « Jour / Semaine / Mois » du Planning : même taille que les autres titres (avant 87 %) */
#E .tete h1 .av-titre{font-size:1em}
#E .feuille h3,html #E .feuille .pq h3,#E .pro-carte h3{font-size:17px!important;letter-spacing:-.01em!important}
html #E .feuille .pq-mois b{font-size:17px!important}
#E .pw h2{font-size:20px!important}
#E .rv-hor b{font:700 20px/1.1 LoginailTitre,Jost,sans-serif!important}
.at-av,#E .psi-mi.psi-p,#E .psi-gt b,#E .psi-p,#E .po-prix b,#E .po-6 input,#E .v-rond .t b,#E .v-grand b,#E .v-av,#E .v-ch-l b,#E .v-chiffres b,
#E .semaine button b,#E .v-lettre,#E .cli .av,#E .fi-pas b,#E .v-fid-t,#E .vf-chiffre,#E .msh b,#E .msh-trois b,#E .msh-g b{font-family:Jost,sans-serif!important;font-weight:500!important;font-style:normal!important}
/* 03/12 (D202) : le nom LOGINAIL de la 1re ouverture en General Sans 700, majuscules, droit (avant : Jost 500 très espacé). Tailles : même largeur qu'avant. */
#E .po-mot,#E .po-imot,#E .po-hmot{font-family:LoginailTitre,Jost,sans-serif!important;font-weight:700!important;font-style:normal!important;letter-spacing:-.01em!important;padding-left:0!important;margin-right:0!important}
#E .po-mot{font-size:22px!important}#E.ouv-doux .po-mot{font-size:28px!important}#E .po-imot{font-size:28px!important}#E.ouv-pro .po-imot{font-size:26px!important}#E .po-hmot{font-size:20px!important}`;
  const s = document.createElement("style"); s.id = "typo-ciel-css"; s.textContent = css; document.head.appendChild(s);
})();
