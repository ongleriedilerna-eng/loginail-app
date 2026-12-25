/* ===== 23/12 (Marie : « quand elle ouvre l'application […] il faut qu'elle propose déjà […] l'option où, quand son écran il est verrouillé, il y a la carte ») =====
   LA CARTE DE L'ÉCRAN VERROUILLÉ, PROPOSÉE UNE FOIS, dès qu'elle est tranquille sur son Accueil (jamais par-dessus le mot d'accueil, les premiers pas, le tour
   ou une autre fenêtre). Appli iPhone seulement, et seulement si l'outil de la carte est vraiment dedans (il répond à « etat »).
   La carte est ALLUMÉE au départ (D441) : « Oui, je la veux » la garde, « Non merci » l'éteint (carte + serveur), la croix ne change rien.
   Un seul effet : l'écran de l'iPhone est noir, il s'allume et la carte monte. Le dessin = celui de l'iPhone (natif/ProchaineCliente),
   24/12 : en vitre claire à la couleur de SON appli (teinte() de prochaine-cliente.js).
   25/12 (Marie : « fais-le apparaître plutôt quand elle quitte l'appli et qu'elle revient, ou le lendemain ») : JAMAIS à sa première venue. Il faut qu'elle soit
   partie de l'appli au moins une minute (ou que l'appli ait été fermée et rouverte), ou que ce soit un autre jour. Toucher une notification et revenir tout de suite ne compte pas.
   Vu une fois = gardé dans CET iPhone, comme le choix lui-même. Chargé APRÈS prochaine-cliente.js. */
(function () {
  const VU = "pc-propose", PC = () => window.__prochaineCliente, E = document.getElementById("E"); if (!E) return;
  const vu = () => { try { return localStorage.getItem(VU) === "1"; } catch (e) { return true; } };
  const note = () => { try { localStorage.setItem(VU, "1"); } catch (e) {} };
  /* sa première venue : le jour (j) et l'heure où elle est partie (p) ; p sans retour dans la minute = elle a quitté l'appli */
  const VENUE = "pc-venue", UNE_MIN = 6e4, jour = () => new Date().toDateString();
  const lisV = () => { try { return JSON.parse(localStorage.getItem(VENUE) || "null"); } catch (e) { return null; } }, garde = o => { try { localStorage.setItem(VENUE, JSON.stringify(o)); } catch (e) {} };
  const connectee = () => typeof S !== "undefined" && !!S && !!S.user && !!S.pret;
  const sort = () => { const o = lisV(); if (vu() || !o || !connectee()) return; o.p = Date.now(); garde(o); };
  const revient = neuve => { const o = lisV(); if (!o || !o.p) return; if (neuve || Date.now() - o.p >= UNE_MIN) o.r = 1; delete o.p; garde(o); };
  revient(true); document.addEventListener("visibilitychange", () => document.hidden ? sort() : revient()); addEventListener("pagehide", sort);
  const revenue = () => { const o = lisV(); if (!o) { if (connectee()) garde({ j: jour() }); return false; } return !!o.r || o.j !== jour(); };

  const st = document.createElement("style"); st.textContent = `
#E .cpv{position:absolute;inset:0;z-index:83;background:rgba(20,24,36,.34);opacity:0;transition:opacity .25s}#E .cpv.on{opacity:1}
#E .cpf{position:absolute;left:0;right:0;bottom:0;z-index:84;box-sizing:border-box;max-height:96%;overflow:auto;padding:34px 24px calc(20px + env(safe-area-inset-bottom,0px));border-radius:28px 28px 0 0;background:#EEF3F8;color:#1C2B4B;font-family:Jost,sans-serif;text-align:center;transform:translateY(105%);transition:transform .38s cubic-bezier(.2,.9,.25,1);overscroll-behavior:contain;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#E .cpf.on{transform:none}
#E .cpf::before{content:"";position:absolute;top:10px;left:50%;width:40px;height:4px;margin-left:-20px;border-radius:9px;background:rgba(30,28,27,.18)}
#E .cpf .cpr-x{position:absolute;z-index:2;top:20px;right:16px;width:36px;height:36px;padding:0;border:0;border-radius:50%;background:#fff;color:inherit;display:grid;place-items:center;cursor:pointer;transition:transform .1s ease-out;-webkit-tap-highlight-color:transparent}
#E .cpf .cpr-x::after{content:"";position:absolute;inset:-6px}#E .cpf .cpr-x:active{transform:scale(.92)}
#E .cpr-tel{position:relative;height:312px;margin:30px 0 0;border:8px solid #10131B;border-radius:46px 46px 0 0;overflow:hidden;background:linear-gradient(175deg,#5E97CC,#80B6E3 48%,#AED5F4);-webkit-mask-image:linear-gradient(#000 84%,transparent calc(100% - 9px));mask-image:linear-gradient(#000 84%,transparent calc(100% - 9px))}
#E .cpr-ile{position:absolute;z-index:3;top:9px;left:50%;width:86px;height:25px;margin-left:-43px;border-radius:13px;background:#10131B}
#E .cpr-date,#E .cpr-h{position:absolute;left:0;right:0;color:#fff;font-family:-apple-system,system-ui,sans-serif}
#E .cpr-date{top:46px;font-size:16px;font-weight:600}#E .cpr-h{top:62px;font-size:74px;line-height:1.1;font-weight:700;letter-spacing:-2px}
#E .cpr-carte{position:absolute;left:7px;right:7px;top:160px;padding:13px 14px 11px;border-radius:24px;background:var(--pc-fond);color:var(--pc-encre);-webkit-backdrop-filter:blur(20px) saturate(1.5);backdrop-filter:blur(20px) saturate(1.5)}
#E .cpr-l{display:flex;align-items:center;gap:6px}#E .cpr-q{flex:1 1 0;min-width:0;display:flex;align-items:center;gap:7px;text-align:left}#E .cpr-q.d{flex-direction:row-reverse;text-align:right}
#E .cpr-q i{flex:none;width:12px;height:12px;border-radius:50%;box-shadow:0 0 0 3px rgba(255,255,255,.7)}
#E .cpr-q b{display:block;font:700 16px/1.2 LoginailTitre,Jost,sans-serif;white-space:nowrap}#E .cpr-q span{display:block;margin-top:2px;font-size:12.5px;line-height:1.25;white-space:nowrap}
#E .cpr-m{flex:none;font-size:13px;line-height:1.2;text-align:center}#E .cpr-m b{display:block;font:700 23px/1.2 LoginailTitre,Jost,sans-serif}
#E .cpr-t{height:4px;margin-top:10px;border-radius:2px;background:var(--pc-trait)}#E .cpr-hh{display:flex;justify-content:space-between;margin-top:4px;font-size:12.5px}
#E .cpr-noir{position:absolute;inset:0;z-index:2;background:#10131B;opacity:0;pointer-events:none}
#E .cpf.anime .cpr-noir{animation:cpNoir .5s ease-out .55s both}@keyframes cpNoir{from{opacity:1}to{opacity:0}}
#E .cpf.anime .cpr-carte{animation:cpCarte .55s cubic-bezier(.32,.72,0,1) .95s both}@keyframes cpCarte{from{opacity:0;transform:translateY(46px)}}
#E .cpf h3{margin:14px 0 0;font:700 25px/1.12 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;color:inherit;text-align:center;text-wrap:balance}
#E .cpf p{margin:8px 0 0;font-size:16.5px;line-height:1.4;color:#1C2B4B;text-wrap:pretty}#E .cpf p.doux{margin-top:12px;font-size:14px;color:#56647C;text-wrap:balance}
#E .cpf .cpr-b{display:block;width:100%;height:52px;margin-top:18px;padding:0 16px;border:0;border-radius:99px;background:var(--v-acc,#2F4C7A);color:#fff;font:500 16.5px Jost,sans-serif;cursor:pointer;transition:transform .1s ease-out;-webkit-tap-highlight-color:transparent}
#E .cpf .cpr-b.non{height:48px;margin-top:8px;background:#fff;color:#1C2B4B}#E .cpf .cpr-b:active{transform:scale(.97)}
@media (max-height:740px){#E .cpr-tel{height:284px;margin-top:26px}#E .cpr-date{top:38px}#E .cpr-h{top:52px;font-size:62px}#E .cpr-carte{top:132px}}
@media (max-height:620px){#E .cpr-tel{height:222px;margin-top:6px;margin-right:0}#E .cpr-ile{display:none}#E .cpr-date{top:14px;font-size:14px}#E .cpr-h{top:29px;font-size:46px;letter-spacing:-1px}#E .cpr-carte{top:86px}#E .cpf{padding-top:26px;padding-bottom:calc(12px + env(safe-area-inset-bottom,0px))}#E .cpf h3{margin-top:4px}#E .cpf p{margin-top:5px;line-height:1.32}#E .cpf .cpr-b{height:46px;margin-top:11px}#E .cpf .cpr-b.non{height:44px;margin-top:6px}#E .cpf p.doux{margin-top:7px;font-size:13px}#E .cpf .cpr-x{top:12px;right:10px}}
@media (max-width:350px){#E .cpf{padding-left:16px;padding-right:16px}#E .cpr-carte{padding-left:10px;padding-right:10px}#E .cpr-l{gap:3px}#E .cpr-q{gap:5px}#E .cpr-q b{font-size:13.5px}#E .cpr-q span{font-size:11px}#E .cpr-m b{font-size:18px}#E .cpf h3{font-size:22px}#E .cpf p{font-size:15.5px}}
@media (prefers-reduced-motion:reduce){#E .cpf{transition:opacity .2s;transform:none;opacity:0}#E .cpf.on{opacity:1}#E .cpf.anime .cpr-noir,#E .cpf.anime .cpr-carte{animation:none}}`;
  document.head.appendChild(st);
  const X = '<svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';

  function ouvre() {
    if (E.querySelector(".cpf")) return;
    const v = document.createElement("div"), f = document.createElement("div"); v.className = "cpv"; f.className = "cpf anime";
    f.setAttribute("role", "dialog"); f.setAttribute("aria-modal", "true"); f.setAttribute("aria-label", "La carte sur ton iPhone verrouillé");
    const date = new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    const t = PC().teinte(), [r, g, b] = [1, 3, 5].map(i => parseInt(t.fond.substr(i, 2), 16));
    f.style.setProperty("--pc-fond", `rgba(${r},${g},${b},${t.voile})`); f.style.setProperty("--pc-encre", t.encre); f.style.setProperty("--pc-trait", t.trait);
    f.innerHTML = `<button class="cpr-x" aria-label="Fermer">${X}</button>
      <div class="cpr-tel" aria-hidden="true"><div class="cpr-ile"></div><div class="cpr-date">${date}</div><div class="cpr-h">10:25</div>
        <div class="cpr-carte"><div class="cpr-l"><div class="cpr-q"><i style="background:#EBB8BC"></i><div><b>Julie M.</b><span>Pose gel</span></div></div>
          <div class="cpr-m">encore<b>35min</b></div><div class="cpr-q d"><i style="background:#8CC7C9"></i><div><b>Inès R.</b><span>Remplissage</span></div></div></div>
          <div class="cpr-t"></div><div class="cpr-hh"><span>9 h 30</span><span>11 h</span></div></div><div class="cpr-noir"></div></div>
      <h3>Un coup d’œil suffit.</h3>
      <p>Quand une cliente est au salon, cette carte reste sur ton iPhone verrouillé : le temps qui reste, et qui arrive après.</p>
      <button class="cpr-b" data-cp="oui">Oui, je la veux</button><button class="cpr-b non" data-cp="non">Non merci</button>
      <p class="doux">Tu peux changer d’avis dans Réglages, Écran verrouillé.</p>`;
    E.append(v, f); note();
    requestAnimationFrame(() => requestAnimationFrame(() => { v.classList.add("on"); f.classList.add("on"); }));
    const enleve = () => { v.remove(); f.remove(); }, part = window.__tirable ? window.__tirable(v, f, { enleve }) : enleve;
    v.onclick = () => part(); f.querySelector(".cpr-x").onclick = () => part();
    f.querySelector('[data-cp="oui"]').onclick = () => { part(); PC().regle(true); };
    f.querySelector('[data-cp="non"]').onclick = () => { part(); PC().regle(false, "Tu peux l’activer dans Réglages"); };
  }

  /* tranquille = son Accueil est devant (rien par-dessus), et elle ne vient pas de toucher l'écran */
  let doigt = 0; addEventListener("pointerdown", () => { doigt = Date.now(); }, true);
  const tranquille = () => { try {
    if (document.hidden || !S.user || !S.pret || S.onglet !== "acc" || E.classList.contains("fe") || Date.now() - doigt < 1500) return false;
    const r = E.getBoundingClientRect(), devant = (x, y) => { const z = document.elementFromPoint(r.left + r.width * x, r.top + r.height * y); return !!(z && z.closest('.vue.on[data-p="acc"]')); };
    return devant(.5, .3) && devant(.5, .5) && devant(.5, .7); } catch (e) { return false; } };
  let bon = 0, dedans = false;
  const t = setInterval(async () => {
    const P = PC(); if (!P || vu() || P.coupe() || !P.dispo()) return clearInterval(t);   /* déjà vue, déjà éteinte, pas dans l'appli iPhone */
    if (!revenue() || !tranquille()) { bon = 0; return; }
    if (!dedans) { dedans = await P.presente(); if (!dedans) return clearInterval(t); }   /* appli iPhone fabriquée sans la carte : on ne propose rien */
    if (++bon < 3 || !tranquille() || vu()) return;
    clearInterval(t); ouvre();
  }, 700);
  window.__carteProposee = { ouvre };
})();
