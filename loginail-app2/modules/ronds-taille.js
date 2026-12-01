/* Loginail · 02/12 (Marie : « réservation en ligne, point d'interrogation, fermer mon salon etc : les ronds n'ont pas tous
   la même taille, faut qu'ils soient tous de la même taille que dans Planning »).
   Planning = 34 px (Fermer mon salon, Mes dispos, jour-complet.js). Ici, on met à 34 px aussi :
   Accueil (cloche des réservations en ligne, « ? » de l'assistante) et Clientes (importer, ajouter, trier).
   Le doigt garde une zone de 44 px (::before), comme dans le Planning. Chargé en dernier. */
(() => {
  const st = document.createElement("style");
  st.textContent = `
#E .v-btns .ai-b,
#E .vue[data-p="cl"] .v-rondb,
#E .vue[data-p="cl"] [data-a="tri-menu"]{width:34px!important;height:34px!important;min-width:34px!important;position:relative}
#E .v-btns .ai-b svg,
#E .vue[data-p="cl"] .v-rondb svg,
#E .vue[data-p="cl"] [data-a="tri-menu"] svg{width:17px!important;height:17px!important}
#E .v-btns .ai-b::before,
#E .vue[data-p="cl"] .v-rondb::before,
#E .vue[data-p="cl"] [data-a="tri-menu"]::before{content:"";position:absolute;inset:-5px;border-radius:50%}`;
  document.head.appendChild(st);
})();
