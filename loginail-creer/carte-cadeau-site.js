/* 09/12 (Marie : « sur son site, si elle veut, elle active la vente de sa carte cadeau » ; choix « par message ») :
   la pro allume « Carte cadeau sur mon site » dans l'appli (Mon site) : BR.carteCadeau = { on: true }.
   Sur son site, une partie « Carte cadeau » avant « Bon à savoir » : la carte à ses couleurs, 3 montants,
   et un bouton qui ouvre un message tout prêt vers son numéro (SMS, ou WhatsApp). Aucun paiement ici :
   elle encaisse comme d'habitude et crée la carte dans l'appli (Réglages › Carte cadeau, D182).
   14/12 (D283) : en plus des montants, jusqu'à 3 PRESTATIONS (BR.carteCadeau.prestations = [{ id, nom, prix }], choisies dans
   Mon site › Ma carte cadeau) : « Ou une prestation », une ligne par prestation (nom, prix) ; la choisie s'écrit en grand sur la carte.
   Une pro qui ne propose que des prestations : montants = [] (plus de montant affiché).
   MÊME FICHIER dans loginail-site ET loginail-app (loginail-creer/) : le changer aux deux endroits. */
(function () {
  if (typeof BR === "undefined" || !BR || !BR.carteCadeau || !BR.carteCadeau.on) return;
  const tel = String(BR.telephone || "").replace(/[^\d+]/g, "");
  if (tel.replace(/\D/g, "").length < 6) return;   /* sans numéro, personne à qui écrire : on ne montre rien */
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
  const st = document.createElement("style");
  st.textContent = `.ccs{--ccs-a:var(--e-acc,#2A1B1E)}
.ccs .ccs-txt{margin:4px 0 14px;font-size:14px;line-height:1.5;opacity:.8}
.ccs .ccs-carte{position:relative;overflow:hidden;aspect-ratio:1.586;max-width:340px;margin:0 auto;border-radius:18px;padding:18px 20px;box-sizing:border-box;
  background:var(--ccs-a);color:var(--ccs-c,#fff);display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 14px 30px -14px rgba(0,0,0,.45)}
.ccs .ccs-carte i{position:absolute;border-radius:50%;background:currentColor;opacity:.08;pointer-events:none}
.ccs .ccs-carte i:nth-of-type(1){width:190px;height:190px;right:-60px;top:-70px}.ccs .ccs-carte i:nth-of-type(2){width:120px;height:120px;right:40px;bottom:-70px}
.ccs .ccs-h{position:relative;font-size:11px;letter-spacing:.2em;text-transform:uppercase}
.ccs .ccs-m{position:relative;font-family:var(--e-titre,inherit);font-size:52px;line-height:1;font-weight:400}
.ccs .ccs-n{position:relative;font-size:13px;opacity:.85;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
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
@media (prefers-reduced-motion:reduce){.ccs .ccs-ch button,.ccs .ccs-go,.ccs .ccs-pz button{transition:none}}`;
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
    const c = aElle || cands.map(net).find(plein) || "rgb(42, 27, 30)"; probe.remove();
    sec.style.setProperty("--ccs-a", c);
    const l = lum(c); sec.style.setProperty("--ccs-c", l != null && l > .6 ? "#1E1C1B" : "#fff"); };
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
      <div class="ccs-carte" role="img"><i></i><i></i><span class="ccs-h">${L.carte}</span><b class="ccs-m"></b><span class="ccs-n">${esc(salon)}</span></div>
      ${M.length > 1 || (M.length && PZ.length) ? `<div class="ccs-ch" role="group">${M.map(m => `<button type="button" data-ccs="${m}" aria-pressed="false">${m} €</button>`).join("")}</div>` : `<div style="height:16px"></div>`}
      ${PZ.length ? `${M.length ? `<div class="ccs-ou">${L.ou || T.fr.ou}</div>` : ""}<div class="ccs-pz" role="group">${PZ.map((p, i) => `<button type="button" data-ccs-pz="${i}" aria-pressed="false"><span>${esc(p.nom)}</span><span>${prixT(p.prix)}</span></button>`).join("")}</div>` : ""}
      <a class="ccs-go">${L.btn}</a><a class="ccs-wa" target="_blank" rel="noopener">${L.wa}</a>`;
    if (avant) avant.before(sec); else secs[secs.length - 1].after(sec);
    couleur(ecran, sec);
    /* un montant (data-ccs) ou une prestation (data-ccs-pz) : la carte, son nom pour les lecteurs d'écran, et le message tout prêt suivent */
    const choisit = b => {
      sec.querySelectorAll("[data-ccs],[data-ccs-pz]").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
      const p = b && b.dataset.ccsPz != null ? PZ[+b.dataset.ccsPz] : null, m = p ? null : b ? +b.dataset.ccs : m0;
      const z = sec.querySelector(".ccs-m"), k = p ? liens((L.msgP || T.fr.msgP)(p)) : lien(m, L);
      z.textContent = p ? p.nom : m + " €"; z.classList.toggle("p", !!p);
      sec.querySelector(".ccs-carte").setAttribute("aria-label", L.carte + " " + z.textContent);
      sec.querySelector(".ccs-go").href = k.sms; sec.querySelector(".ccs-wa").href = k.wa; };
    choisit(sec.querySelector(m0 != null ? `[data-ccs="${m0}"]` : "[data-ccs-pz]"));
    sec.addEventListener("click", e => { const b = e.target.closest("[data-ccs],[data-ccs-pz]"); if (b) choisit(b); });
  };
  const tout = () => document.querySelectorAll(".ecran").forEach(e => { try { pose(e); } catch (x) { console.warn(x); } });
  /* après chaque monte() (langue, style…), comme ecrin-vivant.js ; et une fois la page posée */
  if (typeof monte === "function") { const avant = monte; monte = function (ecran) { const r = avant.apply(this, arguments); [0, 800].forEach(t => setTimeout(() => { try { pose(ecran); } catch (x) { console.warn(x); } }, t)); return r; }; }
  tout(); [400, 1000, 1600, 3000].forEach(t => setTimeout(tout, t));
})();
