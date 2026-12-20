/* 09/12 (Marie : « sur son site, si elle veut, elle active la vente de sa carte cadeau » ; choix « par message ») :
   la pro allume « Carte cadeau sur mon site » dans l'appli (Mon site) : BR.carteCadeau = { on: true }.
   Sur son site, une partie « Carte cadeau » avant « Bon à savoir » : la carte à ses couleurs, 3 montants,
   et un bouton qui ouvre un message tout prêt vers son numéro (SMS, ou WhatsApp). Aucun paiement ici :
   elle encaisse comme d'habitude et crée la carte dans l'appli (Réglages › Carte cadeau, D182).
   14/12 (D283) : en plus des montants, jusqu'à 3 PRESTATIONS (BR.carteCadeau.prestations = [{ id, nom, prix }], choisies dans
   Mon site › Ma carte cadeau) : « Ou une prestation », une ligne par prestation (nom, prix) ; la choisie s'écrit en grand sur la carte.
   Une pro qui ne propose que des prestations : montants = [] (plus de montant affiché).
   MÊME FICHIER dans loginail-site ET loginail-app (loginail-creer/) : le changer aux deux endroits.
   20/12 (sql/82, Marie : « il y a des clientes qui veulent quand même l'acheter en ligne… c'est important ») : « PAYER EN LIGNE ».
   La pro l'allume dans l'appli (Mon site › Ma carte cadeau › Paiement en ligne : BR.carteCadeau.enLigne = true). Sur le vrai site,
   le bouton plein « Payer en ligne » n'apparaît que si le serveur dit oui (carte_salon : Loginail Plus, compte Stripe qui encaisse,
   infos légales) ; « Commander par SMS » passe alors en bouton en contour. 300 € au plus en ligne (au-delà : par message).
   Payer en ligne → une fenêtre du bas : pour qui, de la part de qui, son nom, son e-mail → la page de paiement Stripe (le même
   paiement que l'acompte, directement au salon) → retour ici (…&carte=…&paiement=fini) : « Merci ! » avec la carte et son numéro.
   La carte se crée toute seule dans l'appli de la pro (Réglages › Carte cadeau) et la vente entre dans sa caisse. */
(function () {
  if (typeof BR === "undefined" || !BR || !BR.carteCadeau || !BR.carteCadeau.on) return;
  const tel = String(BR.telephone || "").replace(/[^\d+]/g, "");
  const aTel = tel.replace(/\D/g, "").length >= 6;
  /* le vrai site d'un salon (pas l'aperçu de l'appli, ni une démo) : c'est le serveur qui dit si elle encaisse en ligne */
  const REEL = !!window.LOGI_SLUG && location.search.includes("public");
  let EL = !REEL && BR.carteCadeau.enLigne === true;
  if (!aTel && BR.carteCadeau.enLigne !== true) return;   /* sans numéro et sans paiement en ligne, personne à qui l'acheter : on ne montre rien */
  const MAX_EN_LIGNE = 300;
  const intl = tel.startsWith("+") ? tel.slice(1) : tel.startsWith("00") ? tel.slice(2) : /^0\d{9}$/.test(tel) ? "33" + tel.slice(1) : tel;
  const PZ = (Array.isArray(BR.carteCadeau.prestations) ? BR.carteCadeau.prestations : []).filter(x => x && x.nom && +x.prix > 0).slice(0, 3);
  const M0 = BR.carteCadeau.montants;
  const M = (Array.isArray(M0) && (M0.length || PZ.length) ? M0 : [30, 50, 80]).map(Number).filter(n => n > 0 && n < 1000).slice(0, 4);
  if (!M.length && !PZ.length) return;
  const salon = String(BR.nom || "").trim();
  const prixT = n => String(+n).replace(".", ",") + " €";
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const T = {
    fr: { sur: "À offrir", t: "Carte <em>cadeau</em>", txt: "À offrir pour toutes les prestations du salon.", carte: "Carte cadeau", btn: "Commander par SMS", wa: "ou sur WhatsApp",
      msg: m => `Bonjour, je voudrais offrir une carte cadeau de ${m} €${salon ? " chez " + salon : ""}. Comment puis-je la régler ?`,
      ou: "Ou une prestation", msgP: p => `Bonjour, je voudrais offrir une carte cadeau pour une prestation « ${p.nom} » (${prixT(p.prix)})${salon ? " chez " + salon : ""}. Comment puis-je la régler ?` },
    en: { t: "Gift <em>card</em>", txt: "A gift for any service at the salon.", carte: "Gift card", btn: "Order by text", wa: "or on WhatsApp",
      msg: m => `Hello, I would like to buy a €${m} gift card${salon ? " for " + salon : ""}. How can I pay?`,
      ou: "Or a treatment", msgP: p => `Hello, I would like to buy a gift card for “${p.nom}” (€${String(+p.prix).replace(",", ".")})${salon ? " at " + salon : ""}. How can I pay?` },
    it: { t: "Carta <em>regalo</em>", txt: "Da regalare per tutti i trattamenti del salone.", carte: "Carta regalo", btn: "Ordina via SMS", wa: "o su WhatsApp",
      msg: m => `Buongiorno, vorrei regalare una carta regalo da ${m} €${salon ? " da " + salon : ""}. Come posso pagarla?`,
      ou: "Oppure un trattamento", msgP: p => `Buongiorno, vorrei regalare una carta regalo per un trattamento « ${p.nom} » (${prixT(p.prix)})${salon ? " da " + salon : ""}. Come posso pagarla?` },
    es: { t: "Tarjeta <em>regalo</em>", txt: "Para regalar en todos los servicios del salón.", carte: "Tarjeta regalo", btn: "Pedir por SMS", wa: "o por WhatsApp",
      msg: m => `Hola, quisiera regalar una tarjeta regalo de ${m} €${salon ? " de " + salon : ""}. ¿Cómo puedo pagarla?`,
      ou: "O un servicio", msgP: p => `Hola, quisiera regalar una tarjeta regalo para un servicio « ${p.nom} » (${prixT(p.prix)})${salon ? " de " + salon : ""}. ¿Cómo puedo pagarla?` },
    de: { t: "Geschenk<em>gutschein</em>", txt: "Für alle Behandlungen im Studio.", carte: "Gutschein", btn: "Per SMS bestellen", wa: "oder per WhatsApp",
      msg: m => `Hallo, ich möchte einen Gutschein über ${m} €${salon ? " bei " + salon : ""} verschenken. Wie kann ich bezahlen?`,
      ou: "Oder eine Behandlung", msgP: p => `Hallo, ich möchte einen Gutschein für die Behandlung „${p.nom}“ (${prixT(p.prix)})${salon ? " bei " + salon : ""} verschenken. Wie kann ich bezahlen?` } };
  /* 20/12 : le paiement en ligne (5 langues, comme le reste du site) */
  const P = {
    fr: { pay: "Payer en ligne", offrir: "Offrir", chez: s => "La carte arrive par e-mail.", pour: "Pour qui ?", pourP: "Son prénom", de: "De la part de", fac: "facultatif", deP: "Votre prénom, ou « toute la famille »",
      qui: "Votre prénom et nom", email: "Votre e-mail", cond: "Valable 1 an sur toutes les prestations du salon, en une ou plusieurs fois. Ni remboursable, ni échangeable contre de l’argent. 14 jours pour changer d’avis tant qu’elle n’a pas servi.", lien: "Conditions",
      payer: m => `Payer ${m}`, secu: "Paiement sécurisé par Stripe, directement au salon.", un: "Un instant…", verif: "On vérifie votre paiement.", merci: "Merci !",
      envoye: (e, p) => `Votre carte cadeau est payée. Elle est envoyée à ${e} : vous pouvez transférer l’e-mail à ${p}, ou l’imprimer.`, fermer: "Fermer",
      annule: "Paiement annulé", rien: "Rien n’a été payé.", reprendre: "Réessayer", encore: "On vérifie encore", encoreT: "Si vous avez payé, ne payez pas une deuxième fois : la carte arrive par e-mail. Sinon, contactez le salon.",
      apercu: "Aperçu : sur le vrai site, ta cliente paie ici par carte.", max: m => `Au-delà de ${m} €, commandez par message.`,
      err: { email: "Vérifiez votre e-mail.", pour: "Écrivez pour qui est la carte.", prenom: "Écrivez votre prénom.", trop: "Trop d’essais : réessayez dans une heure.", pas_de_paiement: "Le paiement en ligne n’est plus proposé : commandez par message.",
        choix: "Ce choix n’est plus proposé : rechargez la page.", montant: "Ce montant se commande par message.", autre: "Ça n’a pas marché. Réessayez." } },
    en: { pay: "Pay online", offrir: "Give", chez: s => "The card arrives by email.", pour: "Who is it for?", pourP: "Their first name", de: "From", fac: "optional", deP: "Your first name",
      qui: "Your first and last name", email: "Your email", cond: "Valid for 1 year on all services, in one or several visits. Not refundable or exchangeable for cash. 14 days to change your mind as long as it has not been used.", lien: "Terms",
      payer: m => `Pay ${m}`, secu: "Secure payment by Stripe, straight to the salon.", un: "One moment…", verif: "Checking your payment.", merci: "Thank you!",
      envoye: (e, p) => `Your gift card is paid. It has been sent to ${e}: you can forward the email to ${p}, or print it.`, fermer: "Close",
      annule: "Payment cancelled", rien: "Nothing was charged.", reprendre: "Try again", encore: "Still checking", encoreT: "If you paid, do not pay again: the card arrives by email. Otherwise, contact the salon.",
      apercu: "Preview: on the real site, your client pays here by card.", max: m => `Above €${m}, order by message.`,
      err: { email: "Check your email.", pour: "Write who the card is for.", prenom: "Write your first name.", trop: "Too many tries: try again in an hour.", pas_de_paiement: "Online payment is no longer offered: order by message.",
        choix: "This choice is no longer offered: reload the page.", montant: "This amount is ordered by message.", autre: "That did not work. Try again." } },
    it: { pay: "Paga online", offrir: "Regala", chez: s => "La carta arriva via e-mail.", pour: "Per chi?", pourP: "Il suo nome", de: "Da parte di", fac: "facoltativo", deP: "Il tuo nome",
      qui: "Nome e cognome", email: "La tua e-mail", cond: "Valida 1 anno su tutti i trattamenti, in una o più volte. Non rimborsabile né convertibile in denaro. 14 giorni per cambiare idea finché non è stata usata.", lien: "Condizioni",
      payer: m => `Paga ${m}`, secu: "Pagamento sicuro con Stripe, direttamente al salone.", un: "Un attimo…", verif: "Verifichiamo il pagamento.", merci: "Grazie!",
      envoye: (e, p) => `La carta regalo è pagata. È stata inviata a ${e}: puoi inoltrare l’e-mail a ${p}, o stamparla.`, fermer: "Chiudi",
      annule: "Pagamento annullato", rien: "Nessun addebito.", reprendre: "Riprova", encore: "Verifica in corso", encoreT: "Se hai pagato, non pagare una seconda volta: la carta arriva via e-mail. Altrimenti, contatta il salone.",
      apercu: "Anteprima: sul sito vero, la cliente paga qui con la carta.", max: m => `Oltre ${m} €, ordina via messaggio.`,
      err: { email: "Controlla l’e-mail.", pour: "Scrivi per chi è la carta.", prenom: "Scrivi il tuo nome.", trop: "Troppi tentativi: riprova tra un’ora.", pas_de_paiement: "Il pagamento online non è più disponibile: ordina via messaggio.",
        choix: "Questa scelta non è più disponibile: ricarica la pagina.", montant: "Questo importo si ordina via messaggio.", autre: "Non ha funzionato. Riprova." } },
    es: { pay: "Pagar en línea", offrir: "Regalar", chez: s => "La tarjeta llega por e-mail.", pour: "¿Para quién?", pourP: "Su nombre", de: "De parte de", fac: "opcional", deP: "Tu nombre",
      qui: "Tu nombre y apellido", email: "Tu e-mail", cond: "Válida 1 año en todos los servicios, en una o varias veces. No reembolsable ni canjeable por dinero. 14 días para cambiar de opinión mientras no se haya usado.", lien: "Condiciones",
      payer: m => `Pagar ${m}`, secu: "Pago seguro con Stripe, directamente al salón.", un: "Un momento…", verif: "Comprobamos tu pago.", merci: "¡Gracias!",
      envoye: (e, p) => `Tu tarjeta regalo está pagada. Se ha enviado a ${e}: puedes reenviar el e-mail a ${p}, o imprimirlo.`, fermer: "Cerrar",
      annule: "Pago cancelado", rien: "No se ha cobrado nada.", reprendre: "Reintentar", encore: "Seguimos comprobando", encoreT: "Si has pagado, no pagues otra vez: la tarjeta llega por e-mail. Si no, contacta con el salón.",
      apercu: "Vista previa: en el sitio real, tu clienta paga aquí con tarjeta.", max: m => `Más de ${m} €: pide por mensaje.`,
      err: { email: "Revisa tu e-mail.", pour: "Escribe para quién es la tarjeta.", prenom: "Escribe tu nombre.", trop: "Demasiados intentos: inténtalo en una hora.", pas_de_paiement: "El pago en línea ya no está disponible: pide por mensaje.",
        choix: "Esta opción ya no está disponible: recarga la página.", montant: "Este importe se pide por mensaje.", autre: "No ha funcionado. Inténtalo de nuevo." } },
    de: { pay: "Online bezahlen", offrir: "Verschenken", chez: s => "Der Gutschein kommt per E-Mail.", pour: "Für wen?", pourP: "Vorname", de: "Von", fac: "optional", deP: "Dein Vorname",
      qui: "Vor- und Nachname", email: "Deine E-Mail", cond: "1 Jahr gültig für alle Behandlungen, auf einmal oder in mehreren Besuchen. Nicht erstattbar und nicht in Geld umtauschbar. 14 Tage Widerrufsrecht, solange er nicht benutzt wurde.", lien: "Bedingungen",
      payer: m => `${m} bezahlen`, secu: "Sichere Zahlung mit Stripe, direkt an das Studio.", un: "Einen Moment…", verif: "Wir prüfen deine Zahlung.", merci: "Danke!",
      envoye: (e, p) => `Dein Gutschein ist bezahlt. Er wurde an ${e} geschickt: du kannst die E-Mail an ${p} weiterleiten oder ausdrucken.`, fermer: "Schließen",
      annule: "Zahlung abgebrochen", rien: "Es wurde nichts abgebucht.", reprendre: "Nochmal versuchen", encore: "Wir prüfen noch", encoreT: "Wenn du bezahlt hast, zahle nicht nochmal: der Gutschein kommt per E-Mail. Sonst kontaktiere das Studio.",
      apercu: "Vorschau: auf der echten Seite bezahlt deine Kundin hier mit Karte.", max: m => `Über ${m} €: per Nachricht bestellen.`,
      err: { email: "Prüfe deine E-Mail.", pour: "Schreib, für wen der Gutschein ist.", prenom: "Schreib deinen Vornamen.", trop: "Zu viele Versuche: in einer Stunde erneut.", pas_de_paiement: "Online-Zahlung nicht mehr möglich: per Nachricht bestellen.",
        choix: "Diese Auswahl gibt es nicht mehr: Seite neu laden.", montant: "Dieser Betrag wird per Nachricht bestellt.", autre: "Das hat nicht geklappt. Nochmal versuchen." } } };
  const st = document.createElement("style");
  st.textContent = `.ccs{--ccs-a:var(--e-acc,#2A1B1E)}
.ccs .ccs-txt{margin:4px 0 14px;font-size:14px;line-height:1.5;opacity:.8}
/* 16/12 soir (Marie : « la carte cadeau ne ressemble pas à ça, normalement il y a un petit nœud papillon dessus ») : la carte « Ruban » de l'appli
   (modules/cartes.js) : la carte emballée comme un cadeau, un ruban blanc et son nœud ; les écritures à gauche du ruban */
.ccs .ccs-carte{position:relative;overflow:hidden;isolation:isolate;aspect-ratio:1.586;max-width:340px;margin:0 auto;border-radius:18px;padding:18px 20px 16px;box-sizing:border-box;
  background:radial-gradient(120% 100% at 0% 0%,color-mix(in srgb,var(--ccs-a) 70%,#fff) 0%,transparent 60%),linear-gradient(150deg,var(--ccs-a) 30%,color-mix(in srgb,var(--ccs-a) 84%,#000));
  color:var(--ccs-c,#fff);display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 14px 30px -14px color-mix(in srgb,var(--ccs-a) 60%,rgba(0,0,0,.5))}
.ccs .ccs-carte .ccs-rv{position:absolute;top:0;bottom:0;right:20%;width:24px;z-index:-1;pointer-events:none;
  background:linear-gradient(90deg,rgba(255,255,255,.6),rgba(255,255,255,.97) 38%,rgba(255,255,255,.8) 62%,rgba(255,255,255,.66));box-shadow:0 0 6px rgba(0,0,0,.14)}
.ccs .ccs-carte .ccs-nd{position:absolute;right:calc(20% + 12px - 56px);top:6%;width:112px;height:85px;z-index:-1;pointer-events:none;filter:drop-shadow(0 3px 4px rgba(0,0,0,.2))}
.ccs .ccs-h,.ccs .ccs-m,.ccs .ccs-n{position:relative;max-width:66%}
.ccs .ccs-h{font-size:11px;letter-spacing:.2em;text-transform:uppercase}
.ccs .ccs-m{font-family:var(--e-titre,inherit);font-size:52px;line-height:1;font-weight:400;white-space:nowrap}
.ccs .ccs-n{font-size:13px;opacity:.85;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ccs .ccs-ch{display:flex;justify-content:center;gap:8px;margin:16px 0 14px}
.ccs .ccs-ch button{min-width:72px;min-height:44px;border-radius:999px;border:1.5px solid color-mix(in srgb,var(--ccs-a) 30%,transparent);background:transparent;color:inherit;font:inherit;font-size:15px;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .16s ease}
.ccs .ccs-ch button:active{transform:scale(.96)}
.ccs .ccs-ch button.on{border-color:var(--ccs-a);background:var(--ccs-a);color:var(--ccs-c,#fff)}
.ccs .ccs-go{display:block;width:100%;max-width:340px;margin:0 auto;box-sizing:border-box;padding:15px 18px;border-radius:999px;background:var(--ccs-a);color:var(--ccs-c,#fff);
  text-align:center;text-decoration:none;font-size:13px;letter-spacing:.16em;text-transform:uppercase;-webkit-tap-highlight-color:transparent;transition:transform .16s ease}
.ccs .ccs-go:active{transform:scale(.97)}
.ccs .ccs-wa{display:block;width:max-content;margin:10px auto 0;padding:6px 10px;font-size:13px;color:inherit;opacity:.75;text-decoration:underline;text-underline-offset:3px}
.ecran .defile .ccs .ccs-carte,.ecran .defile .ccs .ccs-carte *,.ecran .defile .ccs .ccs-ch button.on,.ecran .defile .ccs .ccs-go{color:var(--ccs-c,#fff)!important}   /* le site colore ses b et span : la carte garde son texte lisible */
.ccs .ccs-m.p{font-size:27px;line-height:1.12;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;max-width:92%}
.ccs .ccs-ou{max-width:340px;margin:0 auto 8px;font-size:13px;opacity:.7;text-align:center}
.ccs .ccs-pz{display:flex;flex-direction:column;gap:8px;max-width:340px;margin:0 auto 16px}
.ccs .ccs-pz button{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:48px;padding:10px 18px;border-radius:16px;border:1.5px solid color-mix(in srgb,var(--ccs-a) 30%,transparent);background:transparent;color:inherit;font:inherit;font-size:15px;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .16s ease}
.ccs .ccs-pz button:active{transform:scale(.98)}
.ccs .ccs-pz button span:last-child{white-space:nowrap;opacity:.8}
.ccs .ccs-pz button.on{border-color:var(--ccs-a);background:var(--ccs-a);color:var(--ccs-c,#fff)}
.ccs .ccs-pz button.on span:last-child{opacity:1}
.ecran .defile .ccs .ccs-pz button.on,.ecran .defile .ccs .ccs-pz button.on *{color:var(--ccs-c,#fff)!important}
@media (prefers-reduced-motion:reduce){.ccs .ccs-ch button,.ccs .ccs-go,.ccs .ccs-pz button{transition:none}}
/* 20/12 : « Payer en ligne » (plein) au-dessus de « Commander par SMS » qui passe en contour, dans la couleur du texte du site (lisible sur tous les fonds) */
.ccs .ccs-pay{display:block;width:100%;max-width:340px;margin:0 auto 10px;box-sizing:border-box;padding:15px 18px;border:0;border-radius:999px;background:var(--ccs-a);color:var(--ccs-c,#fff);font:inherit;font-size:13px;letter-spacing:.16em;text-transform:uppercase;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .16s ease}
.ccs .ccs-pay:active{transform:scale(.97)}.ccs .ccs-pay[hidden],.ccs .ccs-go[hidden],.ccs .ccs-wa[hidden],.ccs .ccs-max[hidden]{display:none}
.ccs .ccs-go.contour{background:transparent;box-shadow:inset 0 0 0 1.5px currentColor}
.ecran .defile .ccs .ccs-pay{color:var(--ccs-c,#fff)!important}
.ecran .defile .ccs .ccs-go.contour{color:inherit!important}
.ccs .ccs-max{max-width:340px;margin:0 auto 10px;font-size:12.5px;opacity:.7;text-align:center}
/* la fenêtre du bas (comme la réservation, resa-simu.js) */
.ccp{position:absolute;inset:0;z-index:96;pointer-events:none;font-family:Jost,sans-serif;color:#1E1C1B}
html.iph:not(.public) .ccp{left:11px;right:11px;top:11px;bottom:11px;border-radius:53px;overflow:hidden}
body>.ccp{position:fixed}
.ccp .cv{position:absolute;inset:0;background:rgba(20,18,17,.42);opacity:0;transition:opacity .4s}
.ccp .cf{position:absolute;left:0;right:0;bottom:0;max-height:92%;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;background:#F6F3EF;border-radius:30px 30px 0 0;padding:12px 22px calc(26px + env(safe-area-inset-bottom));box-sizing:border-box;transform:translateY(105%);transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.ccp.on{pointer-events:auto}.ccp.on .cv{opacity:1}.ccp.on .cf{transform:none}
.ccp .poi{width:40px;height:5px;border-radius:3px;background:rgba(30,28,27,.2);margin:0 auto 10px}
.ccp .x{position:absolute;top:10px;right:12px;width:44px;height:44px;border:0;border-radius:50%;background:none;font:400 22px/1 Jost,sans-serif;cursor:pointer;color:#1E1C1B;isolation:isolate;transition:transform .1s ease-out}
.ccp .x::before{content:"";position:absolute;inset:4px;border-radius:50%;background:rgba(30,28,27,.06);z-index:-1}
.ccp .x:active{transform:scale(.9)}
.ccp h2{margin:8px 44px 4px;font:700 24px/1.15 LogiTitre,Jost,sans-serif;text-align:center;text-wrap:balance}
.ccp .cs{margin:0 0 16px;font-size:13.5px;color:#6B625C;text-align:center}
.ccp label{display:block;margin:0 0 12px;font-size:13px;color:#4A433E}
.ccp label small{color:#8A8076}
.ccp input{display:block;width:100%;box-sizing:border-box;margin-top:6px;height:50px;padding:0 16px;border:1px solid rgba(30,28,27,.16);border-radius:16px;background:#fff;font:400 16px Jost,sans-serif;color:#1E1C1B;outline:0;-webkit-appearance:none;appearance:none}
.ccp input:focus{border-color:var(--ccp,#1E1C1B);box-shadow:0 0 0 3px color-mix(in srgb,var(--ccp,#1E1C1B) 18%,transparent)}
.ccp .cc2{margin:4px 0 0;font-size:12px;line-height:1.55;color:#6B625C}
.ccp .cc2 a{color:inherit;text-decoration:underline;cursor:pointer}
.ccp .cgo{display:block;width:100%;margin:16px 0 0;border:0;border-radius:999px;padding:17px;background:var(--ccp,#1E1C1B);color:var(--ccp-t,#fff);font:500 13px Jost,sans-serif;letter-spacing:.18em;text-transform:uppercase;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out,opacity .2s}
.ccp .cgo:active{transform:scale(.97)}.ccp .cgo[disabled]{opacity:.5;cursor:default}
.ccp .csec{margin:10px 0 0;font-size:12px;color:#8A8076;text-align:center}
.ccp .cerr{margin:10px 0 0;font-size:13px;color:#A04A4A;text-align:center;min-height:0}
.ccp .cerr:empty{display:none}
.ccp .ccs-carte{margin:6px auto 18px;max-width:300px}
.ccp .ok{width:54px;height:54px;border-radius:50%;margin:4px auto 6px;background:#E2F5EA;display:grid;place-items:center}
.ccp .ok svg{width:26px;height:26px}
.ccp .ccp-c{margin:8px 0 16px}.ccp .ccp-c .ccs-carte{max-width:300px}
.ccp .charge{margin:22px auto;width:26px;height:26px;border-radius:50%;border:2px solid rgba(30,28,27,.15);border-top-color:#1E1C1B;animation:ccp-t .8s linear infinite}
@keyframes ccp-t{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.ccp .cf,.ccp .cv{transition:none}.ccp .charge{animation-duration:2s}}`;
  document.head.appendChild(st);
  /* la couleur du salon : celle de l'habit du site (--e-acc), sinon celle du bouton Réserver ; texte clair ou foncé selon la couleur */
  const lum = c => { const m = String(c || "").match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number);
    if (v.length > 3 && v[3] < .6) return null; return (v[0] * .299 + v[1] * .587 + v[2] * .114) / 255; };
  const couleur = (ecran, sec) => {
    const probe = document.createElement("i"); probe.style.cssText = "position:absolute;visibility:hidden"; sec.appendChild(probe);
    const net = c => { if (!c) return ""; probe.style.color = ""; probe.style.color = c; return getComputedStyle(probe).color; };
    /* même choix que ecrin-vivant.js : la première couleur bien pleine et pas trop claire (bouton Réserver, boutons du site, --btn, nom du salon) */
    const plein = c => { const l = lum(c); return l != null && l < .8; };
    const b = ecran.querySelector(".hent [data-res],.hent .he-btn") || ecran.querySelector("[data-res]"), h1 = ecran.querySelector(".hent h1,h1");
    const cands = [getComputedStyle(ecran).getPropertyValue("--e-acc").trim(), b && getComputedStyle(b).backgroundColor,
      ...[...ecran.querySelectorAll(".btns .plein,.onglets button.on,.hp .plein,.bouton,.pc-cat .on,.seg .on")].map(e => getComputedStyle(e).backgroundColor),
      getComputedStyle(ecran).getPropertyValue("--btn").trim(), h1 && getComputedStyle(h1).color];
    /* 14/12 (Marie : « si elle clique sur carte cadeau, que ça modifie aussi la couleur » → « sa couleur à elle ») : la couleur choisie pour la carte dans Personnaliser (BR.cadeauCouleur) passe d'abord */
    const aElle = /^#[0-9a-f]{6}$/i.test(BR.cadeauCouleur || "") ? net(BR.cadeauCouleur) : "";
    /* 16/12 soir (Marie : « les couleurs de la carte cadeau, plutôt par rapport à toutes les couleurs qu'il y a dans le salon, les couleurs pastel
       pour les prestations, tu mets celle-là ») : sans choix à elle, la carte prend la 1re couleur de son site (le pastel de « Mes prestations ») */
    let pal = []; try { pal = palette(ecran, sec); } catch (x) {}
    const c = aElle || (pal[0] && net(pal[0])) || cands.map(net).find(plein) || "rgb(42, 27, 30)"; probe.remove();
    sec.style.setProperty("--ccs-a", c);
    const l = lum(c); sec.style.setProperty("--ccs-c", l != null && l > .6 ? "#1E1C1B" : "#fff"); };
  /* le nœud papillon : le même dessin que la carte de l'appli */
  const NOEUD = `<svg class="ccs-nd" viewBox="0 0 84 64" aria-hidden="true"><path d="M39 33 31 62l6-4 4 5 1-29z" fill="#fff" fill-opacity=".86"/><path d="M45 33l8 28-6-3-4 5-1-29z" fill="#fff" fill-opacity=".78"/><path d="M42 31C30 6 6 6 9 22c2 11 18 12 33 9z" fill="#fff"/><path d="M42 31C54 6 78 6 75 22c-2 11-18 12-33 9z" fill="#fff" fill-opacity=".9"/><path d="M40 29C31 16 18 13 15 19M44 29c9-13 22-16 25-10" fill="none" stroke="#000" stroke-opacity=".1" stroke-width="1.4" stroke-linecap="round"/><ellipse cx="42" cy="31" rx="6.5" ry="7.5" fill="#fff"/><ellipse cx="42" cy="31" rx="6.5" ry="7.5" fill="none" stroke="#000" stroke-opacity=".08"/></svg>`;
  /* les couleurs de SON site, pour sa carte : le pastel de « Mes prestations », le bouton Réserver (et son pastel), l'accent du site, les autres parties.
     Une couleur trop proche du fond de la partie « Carte cadeau » passe après (la carte ne se perdrait pas dans le fond). */
  const enHex = c => { try { const cv = document.createElement("canvas"); cv.width = cv.height = 1; const x = cv.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, 1, 1);
    x.fillStyle = "#fff"; x.fillStyle = c; x.fillRect(0, 0, 1, 1); const d = x.getImageData(0, 0, 1, 1).data; return "#" + [d[0], d[1], d[2]].map(v => v.toString(16).padStart(2, "0")).join(""); } catch (e) { return ""; } };
  const rvb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), lumH = h => { const v = rvb(h); return (v[0] * .299 + v[1] * .587 + v[2] * .114) / 255; };
  const ecart = (a, b) => { const x = rvb(a), y = rvb(b); return Math.abs(x[0] - y[0]) + Math.abs(x[1] - y[1]) + Math.abs(x[2] - y[2]); };
  const melange = (h, k) => "#" + rvb(h).map(v => Math.round(v + (255 - v) * k).toString(16).padStart(2, "0")).join("");
  const palette = (ecran, sec) => {
    const DF = ecran.querySelector(".defile"), fond = c => { const v = c && getComputedStyle(c).backgroundColor; return v && !/rgba\(.*,\s*0\)$|transparent/.test(v) ? enHex(v) : ""; };
    const presta = DF && (DF.querySelector(":scope>.sec.e-presta") || (DF.querySelector('[data-s="presta"]') || {}).closest && DF.querySelector('[data-s="presta"]').closest(".sec"));
    const b = ecran.querySelector(".hent [data-res],.hent .he-btn") || ecran.querySelector("[data-res]");
    const btn = b ? enHex(getComputedStyle(b).backgroundColor) : "", acc = enHex(getComputedStyle(ecran).getPropertyValue("--e-acc").trim() || "transparent");
    const autres = DF ? [...DF.querySelectorAll(":scope>.sec")].map(fond) : [];
    const l = [], ici = sec ? fond(sec) : "", ok = h => /^#[0-9a-f]{6}$/i.test(h || "") && lumH(h) < .965 && !l.some(x => ecart(x, h) < 40);
    [fond(presta), btn && melange(btn, .72), btn, acc && lumH(acc) < .9 ? melange(acc, .75) : "", acc, ...autres, btn && melange(btn, .45)].forEach(h => { if (ok(h)) l.push(h.toLowerCase()); });
    return ici ? l.filter(h => ecart(h, ici) >= 40).concat(l.filter(h => ecart(h, ici) < 40)) : l; };
  window.LGN_CADEAU = { palette: () => { const e = document.querySelector(".ecran"), s = e && e.querySelector(".defile>.ccs"); return e ? palette(e, s) : []; } };
  const lien = (m, L) => { const t = encodeURIComponent(L.msg(m)); return { sms: `sms:${tel}?&body=${t}`, wa: `https://wa.me/${intl.replace(/\D/g, "")}?text=${t}` }; };
  const liens = txt => { const t = encodeURIComponent(txt); return { sms: `sms:${tel}?&body=${t}`, wa: `https://wa.me/${intl.replace(/\D/g, "")}?text=${t}` }; };
  const pose = ecran => {
    const DF = ecran && ecran.querySelector(".defile"); if (!DF) return;
    { const deja = DF.querySelector(":scope>.ccs"); if (deja) { couleur(ecran, deja); return; } }   /* déjà posée : on reprend seulement la couleur (le site choisit la sienne un peu après) */
    const secs = [...DF.querySelectorAll(":scope>.sec")]; if (!secs.length) return;
    const avant = secs.find(s => s.querySelector(".puce,.tuiles,.ronds,.tags,.flot")) || secs.find(s => s.querySelector(".infos,.hp,.planfond,.dz-i")) || null;
    const lang = ecran._lang && T[ecran._lang] ? ecran._lang : "fr", L = T[lang], m0 = M.length ? M[Math.min(1, M.length - 1)] : null;
    const ecrin = ecran.classList.contains("ecrin");
    const titre = ecrin ? `<div class="ti e-titre">${L.sur ? `<small>${L.sur}</small>` : ""}<span class="e-tt">${L.t}</span></div>` : `<div class="ti">${L.t.replace(/<\/?em>/g, "")}</div>`;
    const sec = document.createElement("div"); sec.className = "sec ccs";
    sec.innerHTML = `${titre}<p class="ccs-txt">${L.txt}</p>
      <div class="ccs-carte" role="img"><i class="ccs-rv"></i>${NOEUD}<span class="ccs-h">${L.carte}</span><b class="ccs-m"></b><span class="ccs-n">${esc(salon)}</span></div>
      ${M.length > 1 || (M.length && PZ.length) ? `<div class="ccs-ch" role="group">${M.map(m => `<button type="button" data-ccs="${m}" aria-pressed="false">${m} €</button>`).join("")}</div>` : `<div style="height:16px"></div>`}
      ${PZ.length ? `${M.length ? `<div class="ccs-ou">${L.ou || T.fr.ou}</div>` : ""}<div class="ccs-pz" role="group">${PZ.map((p, i) => `<button type="button" data-ccs-pz="${i}" aria-pressed="false"><span>${esc(p.nom)}</span><span>${prixT(p.prix)}</span></button>`).join("")}</div>` : ""}
      <p class="ccs-max" hidden></p><button type="button" class="ccs-pay" data-ccs-pay hidden>${(P[lang] || P.fr).pay}</button>
      <a class="ccs-go"${aTel ? "" : " hidden"}>${L.btn}</a><a class="ccs-wa" target="_blank" rel="noopener"${aTel ? "" : " hidden"}>${L.wa}</a>`;
    sec._lang = lang;
    if (avant) avant.before(sec); else secs[secs.length - 1].after(sec);
    couleur(ecran, sec);
    /* un montant (data-ccs) ou une prestation (data-ccs-pz) : la carte, son nom pour les lecteurs d'écran, et le message tout prêt suivent */
    const choisit = b => {
      sec.querySelectorAll("[data-ccs],[data-ccs-pz]").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
      const p = b && b.dataset.ccsPz != null ? PZ[+b.dataset.ccsPz] : null, m = p ? null : b ? +b.dataset.ccs : m0;
      const z = sec.querySelector(".ccs-m"), k = p ? liens((L.msgP || T.fr.msgP)(p)) : lien(m, L);
      z.textContent = p ? p.nom : m + " €"; z.classList.toggle("p", !!p);
      sec.querySelector(".ccs-carte").setAttribute("aria-label", L.carte + " " + z.textContent);
      sec.querySelector(".ccs-go").href = k.sms; sec.querySelector(".ccs-wa").href = k.wa;
      /* 20/12 : ce qui partira au paiement en ligne (le serveur reprend le montant sur le site) */
      sec._choix = p ? { presta: +b.dataset.ccsPz, prix: +p.prix, nom: p.nom } : { montant: m, prix: m };
      boutons(sec); };
    choisit(sec.querySelector(m0 != null ? `[data-ccs="${m0}"]` : "[data-ccs-pz]"));
    sec.addEventListener("click", e => { if (e.target.closest("[data-ccs-pay]")) return ouvrePaiement(sec); const b = e.target.closest("[data-ccs],[data-ccs-pz]"); if (b) choisit(b); });
  };

  /* ---------- 20/12 : PAYER EN LIGNE ---------- */
  const PL = sec => P[sec && sec._lang] || P.fr;
  /* le bouton plein se montre si le salon encaisse en ligne et si le choix fait 300 € au plus ; sinon tout reste comme avant */
  function boutons(sec) {
    const c = sec._choix || {}, peut = EL && +c.prix > 0 && +c.prix <= MAX_EN_LIGNE;
    const pay = sec.querySelector(".ccs-pay"), go = sec.querySelector(".ccs-go"), mx = sec.querySelector(".ccs-max");
    pay.hidden = !peut; go.classList.toggle("contour", peut);
    mx.hidden = !(EL && !peut && aTel); if (!mx.hidden) mx.textContent = PL(sec).max(MAX_EN_LIGNE);
    sec.hidden = !peut && !aTel;   /* sans numéro : la partie ne vit que par le paiement en ligne */
  }
  const COFFRE = "https://scfhaombuptmrlkdhcsl.supabase.co", CLE = "sb_publishable_lYx1ZH0k3EFrUhZ3v0W8gw_yhGPOhbq";
  const argent = corps => fetch(COFFRE + "/functions/v1/acompte", { method: "POST", headers: { apikey: CLE, "Content-Type": "application/json" }, body: JSON.stringify(corps) })
    .then(async r => { const j = await r.json().catch(() => null); if (!r.ok) throw new Error((j && j.erreur) || "autre"); return j; });
  if (REEL && BR.carteCadeau.enLigne === true) {
    fetch(COFFRE + "/rest/v1/rpc/carte_salon", { method: "POST", headers: { apikey: CLE, "Content-Type": "application/json" }, body: JSON.stringify({ s: window.LOGI_SLUG }) })
      .then(r => r.ok ? r.json() : false).then(o => { EL = o === true; document.querySelectorAll(".defile>.ccs").forEach(boutons); }).catch(() => {});
  }
  const hexDe = c => { const m = String(c || "").match(/rgba?\(([^)]+)\)/); if (!m) return /^#[0-9a-f]{6}$/i.test(c || "") ? c : "";
    return "#" + m[1].split(/[ ,\/]+/).filter(Boolean).slice(0, 3).map(v => Math.round(+v).toString(16).padStart(2, "0")).join(""); };
  let F = null;   /* la fenêtre du bas : une pour la page */
  function fenetre(sec) {
    if (!F) {
      const ici = document.querySelector(".tel") || document.body;
      ici.insertAdjacentHTML("beforeend", `<div class="ccp" id="ccp"><div class="cv" data-ccp-x></div><div class="cf" role="dialog" aria-modal="true"></div></div>`);
      F = document.getElementById("ccp");
      F.addEventListener("click", e => { if (e.target.closest("[data-ccp-x]")) ferme(); });
      F.addEventListener("submit", e => { e.preventDefault(); envoie(); });
      F.addEventListener("input", () => { const er = F.querySelector(".cerr"); if (er) er.textContent = ""; });   /* l'erreur part dès qu'on corrige */
      if (typeof glisse === "function") { const cf = F.querySelector(".cf"); glisse(cf, () => cf, (dx, dy) => { if (dy > 90 && cf.scrollTop <= 0) ferme(); }, false, e => !e.target.closest("button,a,input")); }
    }
    if (sec) { const s = getComputedStyle(sec); F.style.setProperty("--ccp", s.getPropertyValue("--ccs-a").trim() || "#1E1C1B"); F.style.setProperty("--ccp-t", s.getPropertyValue("--ccs-c").trim() || "#fff"); F._sec = sec; }
    return F;
  }
  const montre = (h) => { const f = fenetre(F && F._sec); f.querySelector(".cf").innerHTML = `<div class="poi"></div><button type="button" class="x" data-ccp-x aria-label="${PL(f._sec).fermer}">×</button>${h}`; requestAnimationFrame(() => f.classList.add("on")); return f; };
  function ferme() { if (F) F.classList.remove("on"); }
  /* la carte de la page, recopiée dans la fenêtre : dans un .ccs (son style) avec les couleurs du salon ; le numéro sur la ligne du haut */
  const carteHtml = (sec, num) => { const c = sec.querySelector(".ccs-carte").cloneNode(true); if (num) { const h = c.querySelector(".ccs-h"); h.textContent += " n° " + num; }
    const s = getComputedStyle(sec), v = n => esc(s.getPropertyValue(n).trim());
    return `<div class="ccs ccp-c" style="--ccs-a:${v("--ccs-a") || "#1E1C1B"};--ccs-c:${v("--ccs-c") || "#fff"};--e-titre:${v("--e-titre") || "inherit"}">${c.outerHTML}</div>`; };
  function ouvrePaiement(sec) {
    const L = PL(sec), c = sec._choix; if (!c) return;
    fenetre(sec);
    const quoi = c.nom ? c.nom : prixT(c.prix), m = prixT(c.prix);
    montre(`<h2>${L.offrir} ${esc(quoi)}</h2><p class="cs">${esc(L.chez(salon || ""))}</p>
      <form novalidate>
        <label>${L.pour}<input name="pour" maxlength="24" autocomplete="off" placeholder="${esc(L.pourP)}" required></label>
        <label>${L.de} <small>(${L.fac})</small><input name="de" maxlength="24" autocomplete="off" placeholder="${esc(L.deP)}"></label>
        <label>${L.qui}<input name="qui" maxlength="80" autocomplete="name" required></label>
        <label>${L.email}<input name="email" type="email" maxlength="120" autocomplete="email" inputmode="email" required></label>
        <p class="cc2">${L.cond} <a data-legp="cgv">${L.lien}</a></p>
        <button class="cgo" type="submit">${L.payer(m)}</button>
        <p class="csec">${L.secu}</p><p class="cerr" role="alert"></p>
      </form>`);
  }
  async function envoie() {
    const sec = F._sec, L = PL(sec), c = sec._choix, f = F.querySelector("form"); if (!f || !c) return;
    const v = n => f.elements[n].value.trim(), err = F.querySelector(".cerr"), b = F.querySelector(".cgo");
    const qui = v("qui").split(/\s+/), prenom = qui.shift() || "", nom = qui.join(" ");
    const manque = !v("pour") ? ["pour", L.err.pour] : !prenom ? ["qui", L.err.prenom] : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")) ? ["email", L.err.email] : null;
    if (manque) { err.textContent = manque[1]; f.elements[manque[0]].focus(); return; }
    err.textContent = "";
    if (!REEL) { err.textContent = L.apercu; return; }
    b.disabled = true; const t0 = b.textContent; b.textContent = L.un;
    try {
      const r = await argent(Object.assign({ action: "carte_payer", s: window.LOGI_SLUG, pour: v("pour"), de: v("de") || null, prenom, nom: nom || null, email: v("email"), accord: true,
        couleur: hexDe(getComputedStyle(sec).getPropertyValue("--ccs-a").trim()) || null }, c.nom ? { presta: c.presta } : { montant: c.montant }));
      if (!/^https:\/\/([a-z0-9-]+\.)*stripe\.com\//.test(r.url || "")) throw new Error("autre");
      dehors(r.url);
    } catch (x) { b.disabled = false; b.textContent = t0; err.textContent = L.err[x.message] || L.err.autre; }
  }
  function dehors(url) { try { if (window.top !== window && window.top.location.origin === location.origin) return void (window.top.location.href = url); } catch (e) {} location.href = url; }
  /* retour de Stripe : …&carte=<id>&paiement=fini|abandon ; on redemande au serveur, on ne croit jamais l'adresse */
  async function retour() {
    const q = new URLSearchParams(location.search), id = q.get("carte"), pa = q.get("paiement");
    if (!REEL || !id || !/^[0-9a-f-]{36}$/i.test(id) || !pa) return;
    try { q.delete("carte"); q.delete("paiement"); history.replaceState(null, "", location.pathname + "?" + q.toString().replace(/=(&|$)/g, "$1") + location.hash); } catch (e) {}
    let sec = null; for (let n = 0; n < 30 && !(sec = document.querySelector(".defile>.ccs")); n++) await new Promise(r => setTimeout(r, 200));
    fenetre(sec); const L = PL(sec);
    montre(`<h2>${L.un}</h2><p class="cs">${L.verif}</p><div class="charge"></div>`);
    for (let n = 0; n < 8; n++) {
      let a; try { a = await argent({ action: "carte_etat", id, abandon: pa === "abandon" }); } catch (e) { await new Promise(r => setTimeout(r, 1500)); continue; }
      if (a.etat === "attente") { await new Promise(r => setTimeout(r, 1500)); continue; }
      if (a.etat === "libere") return montre(`<h2>${L.annule}</h2><p class="cs">${L.rien}</p>${sec && sec._choix ? `<button type="button" class="cgo" data-ccp-encore>${L.reprendre}</button>` : ""}`);
      if (a.etat === "paye" && sec) {
        /* la carte telle qu'elle a été payée (montant ou prestation), avec son numéro */
        const p = a.presta ? PZ.findIndex(x => x.nom === a.presta) : -1, bt = p >= 0 ? sec.querySelector(`[data-ccs-pz="${p}"]`) : sec.querySelector(`[data-ccs="${a.cents / 100}"]`);
        if (bt) bt.click();
        return montre(`<div class="ok"><svg viewBox="0 0 24 24" fill="none" stroke="#1D6B3F" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>
          <h2>${L.merci}</h2>${carteHtml(sec, a.numero)}<p class="cs">${esc(L.envoye(a.email, a.pour))}</p><button type="button" class="cgo" data-ccp-x>${L.fermer}</button>`);
      }
      break;
    }
    montre(`<h2>${L.encore}</h2><p class="cs">${L.encoreT}</p><button type="button" class="cgo" data-ccp-x>${L.fermer}</button>`);
  }
  document.addEventListener("click", e => { if (e.target.closest("[data-ccp-encore]") && F && F._sec) ouvrePaiement(F._sec); });
  setTimeout(retour, 300);
  const tout = () => document.querySelectorAll(".ecran").forEach(e => { try { pose(e); } catch (x) { console.warn(x); } });
  /* après chaque monte() (langue, style…), comme ecrin-vivant.js ; et une fois la page posée */
  if (typeof monte === "function") { const avant = monte; monte = function (ecran) { const r = avant.apply(this, arguments); [0, 800].forEach(t => setTimeout(() => { try { pose(ecran); } catch (x) { console.warn(x); } }, t)); return r; }; }
  tout(); [400, 1000, 1600, 3000].forEach(t => setTimeout(tout, t));
})();
