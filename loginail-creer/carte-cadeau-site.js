/* 09/12 (Marie : « sur son site, si elle veut, elle active la vente de sa carte cadeau » ; choix « par message ») :
   la pro allume « Carte cadeau sur mon site » dans l'appli (Mon site) : BR.carteCadeau = { on: true }.
   Sur son site, une partie « Carte cadeau » avant « Bon à savoir » : la carte à ses couleurs, 3 montants,
   et un bouton qui ouvre un message tout prêt vers son numéro (SMS, ou WhatsApp). Aucun paiement ici :
   elle encaisse comme d'habitude et crée la carte dans l'appli (Réglages › Carte cadeau, D182).
   MÊME FICHIER dans loginail-site ET loginail-app (loginail-creer/) : le changer aux deux endroits. */
(function () {
  if (typeof BR === "undefined" || !BR || !BR.carteCadeau || !BR.carteCadeau.on) return;
  const tel = String(BR.telephone || "").replace(/[^\d+]/g, "");
  if (tel.replace(/\D/g, "").length < 6) return;   /* sans numéro, personne à qui écrire : on ne montre rien */
  const intl = tel.startsWith("+") ? tel.slice(1) : tel.startsWith("00") ? tel.slice(2) : /^0\d{9}$/.test(tel) ? "33" + tel.slice(1) : tel;
  const M = (Array.isArray(BR.carteCadeau.montants) && BR.carteCadeau.montants.length ? BR.carteCadeau.montants : [30, 50, 80])
    .map(Number).filter(n => n > 0 && n < 1000).slice(0, 4);
  const salon = String(BR.nom || "").trim();
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const T = {
    fr: { sur: "À offrir", t: "Carte <em>cadeau</em>", txt: "À offrir pour toutes les prestations du salon.", carte: "Carte cadeau", btn: "Commander par SMS", wa: "ou sur WhatsApp",
      msg: m => `Bonjour, je voudrais offrir une carte cadeau de ${m} €${salon ? " chez " + salon : ""}. Comment puis-je la régler ?` },
    en: { t: "Gift <em>card</em>", txt: "A gift for any service at the salon.", carte: "Gift card", btn: "Order by text", wa: "or on WhatsApp",
      msg: m => `Hello, I would like to buy a €${m} gift card${salon ? " for " + salon : ""}. How can I pay?` },
    it: { t: "Carta <em>regalo</em>", txt: "Da regalare per tutti i trattamenti del salone.", carte: "Carta regalo", btn: "Ordina via SMS", wa: "o su WhatsApp",
      msg: m => `Buongiorno, vorrei regalare una carta regalo da ${m} €${salon ? " da " + salon : ""}. Come posso pagarla?` },
    es: { t: "Tarjeta <em>regalo</em>", txt: "Para regalar en todos los servicios del salón.", carte: "Tarjeta regalo", btn: "Pedir por SMS", wa: "o por WhatsApp",
      msg: m => `Hola, quisiera regalar una tarjeta regalo de ${m} €${salon ? " de " + salon : ""}. ¿Cómo puedo pagarla?` },
    de: { t: "Geschenk<em>gutschein</em>", txt: "Für alle Behandlungen im Studio.", carte: "Gutschein", btn: "Per SMS bestellen", wa: "oder per WhatsApp",
      msg: m => `Hallo, ich möchte einen Gutschein über ${m} €${salon ? " bei " + salon : ""} verschenken. Wie kann ich bezahlen?` } };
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
@media (prefers-reduced-motion:reduce){.ccs .ccs-ch button,.ccs .ccs-go{transition:none}}`;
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
    const c = cands.map(net).find(plein) || "rgb(42, 27, 30)"; probe.remove();
    sec.style.setProperty("--ccs-a", c);
    const l = lum(c); sec.style.setProperty("--ccs-c", l != null && l > .6 ? "#1E1C1B" : "#fff"); };
  const lien = (m, L) => { const t = encodeURIComponent(L.msg(m)); return { sms: `sms:${tel}?&body=${t}`, wa: `https://wa.me/${intl.replace(/\D/g, "")}?text=${t}` }; };
  const pose = ecran => {
    const DF = ecran && ecran.querySelector(".defile"); if (!DF) return;
    { const deja = DF.querySelector(":scope>.ccs"); if (deja) { couleur(ecran, deja); return; } }   /* déjà posée : on reprend seulement la couleur (le site choisit la sienne un peu après) */
    const secs = [...DF.querySelectorAll(":scope>.sec")]; if (!secs.length) return;
    const avant = secs.find(s => s.querySelector(".puce,.tuiles,.ronds,.tags,.flot")) || secs.find(s => s.querySelector(".infos,.hp,.planfond,.dz-i")) || null;
    const lang = ecran._lang && T[ecran._lang] ? ecran._lang : "fr", L = T[lang], m0 = M[Math.min(1, M.length - 1)];
    const ecrin = ecran.classList.contains("ecrin");
    const titre = ecrin ? `<div class="ti e-titre">${L.sur ? `<small>${L.sur}</small>` : ""}<span class="e-tt">${L.t}</span></div>` : `<div class="ti">${L.t.replace(/<\/?em>/g, "")}</div>`;
    const sec = document.createElement("div"); sec.className = "sec ccs";
    const l = lien(m0, L);
    sec.innerHTML = `${titre}<p class="ccs-txt">${L.txt}</p>
      <div class="ccs-carte" role="img" aria-label="${esc(L.carte)} ${m0} €"><i></i><i></i><span class="ccs-h">${L.carte}</span><b class="ccs-m">${m0} €</b><span class="ccs-n">${esc(salon)}</span></div>
      ${M.length > 1 ? `<div class="ccs-ch" role="group">${M.map(m => `<button type="button" data-ccs="${m}" class="${m === m0 ? "on" : ""}" aria-pressed="${m === m0}">${m} €</button>`).join("")}</div>` : `<div style="height:16px"></div>`}
      <a class="ccs-go" href="${l.sms}">${L.btn}</a><a class="ccs-wa" href="${l.wa}" target="_blank" rel="noopener">${L.wa}</a>`;
    if (avant) avant.before(sec); else secs[secs.length - 1].after(sec);
    couleur(ecran, sec);
    sec.addEventListener("click", e => { const b = e.target.closest("[data-ccs]"); if (!b) return; const m = +b.dataset.ccs, k = lien(m, L);
      sec.querySelectorAll("[data-ccs]").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
      sec.querySelector(".ccs-m").textContent = m + " €"; sec.querySelector(".ccs-carte").setAttribute("aria-label", L.carte + " " + m + " €");
      sec.querySelector(".ccs-go").href = k.sms; sec.querySelector(".ccs-wa").href = k.wa; });
  };
  const tout = () => document.querySelectorAll(".ecran").forEach(e => { try { pose(e); } catch (x) { console.warn(x); } });
  /* après chaque monte() (langue, style…), comme ecrin-vivant.js ; et une fois la page posée */
  if (typeof monte === "function") { const avant = monte; monte = function (ecran) { const r = avant.apply(this, arguments); [0, 800].forEach(t => setTimeout(() => { try { pose(ecran); } catch (x) { console.warn(x); } }, t)); return r; }; }
  tout(); [400, 1000, 1600, 3000].forEach(t => setTimeout(tout, t));
})();
