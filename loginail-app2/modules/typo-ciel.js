/* ===== 02/12 nuit (D199) · LA NOUVELLE ÉCRITURE SEULE (Marie : « met uniquement en ligne notre nouvelle typographie ») =====
   Chargé EN DERNIER. Ne change QUE l'écriture, pas les couleurs (elles restent celles choisies par la pro) :
   - titres en Unbounded (voir polices.css), plus petits : titre du haut 21 px sur une ligne, sans 2e mot en couleur ;
   - titres des fenêtres 17 px ; heure en grand d'un rendez-vous en Unbounded ; chiffres et lettres des ronds en Jost 500.
   Repris tel quel de la version Ciel (branche produit/ciel-0212, ciel.js), sans le jaune ni le logo. */
(function () {
  const css = `
#E .v-haut h1,#E .v-haut .tete h1,#E h1,#E h2{letter-spacing:-.02em}
#E .vue[data-p] .v-haut .tete h1,#E .tete h1{font-weight:650!important;font-size:21px!important;letter-spacing:-.01em!important;line-height:1.15!important;white-space:nowrap;color:var(--v-encre)!important}
#E .tete h1 em{color:inherit!important;-webkit-text-fill-color:currentColor;font-style:normal}
/* la date de l'Accueil : jamais sous 16 px ; si elle ne tient pas sur une ligne, « 27 septembre » passe dessous */
#E .vue[data-p] .v-haut-acc .tete h1{font-size:max(16px,min(21px,calc((100cqw - 106px) / (var(--n, 21) * .73))))!important;white-space:normal!important}
#E .v-haut-acc .tete h1 em{white-space:nowrap}
#E .feuille h3,html #E .feuille .pq h3,#E .pro-carte h3{font-size:17px!important;letter-spacing:-.01em!important}
html #E .feuille .pq-mois b{font-size:17px!important}
#E .pw h2{font-size:20px!important}
#E .rv-hor b{font:700 20px/1.1 Unbounded,Jost,sans-serif!important}
.at-av,#E .psi-mi.psi-p,#E .psi-gt b,#E .psi-p,#E .po-prix b,#E .po-6 input,#E .urs-gros,#E .v-rond .t b,#E .v-grand b,#E .v-av,#E .v-ch-l b,#E .v-chiffres b,
#E .semaine button b,#E .v-lettre,#E .cli .av,#E .fi-pas b,#E .v-fid-t,#E .vf-chiffre,#E .msh b,#E .msh-trois b,#E .msh-g b{font-family:Jost,sans-serif!important;font-weight:500!important;font-style:normal!important}`;
  const s = document.createElement("style"); s.id = "typo-ciel-css"; s.textContent = css; document.head.appendChild(s);
})();
