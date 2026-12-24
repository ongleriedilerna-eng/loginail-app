/* ===== 22/11 (Marie, D80) : la fiche d'une prestation =====
   Son prix (à partir de / fixe / sur devis), « C'est quoi ? » avec un texte proposé, et des photos si elle veut.
   contenu.js garde l'enregistrement de la liste (D79) et appelle __prestaFiche. Les photos ne partent qu'au moment d'enregistrer.
   17/12 (Marie : « que ce soit toujours actif et que ça soit elle qui choisit de désactiver ») : l'interrupteur « Sur mon site »,
   ALLUMÉ d'office (nouvelle prestation comme ancienne). Éteint = « cachee: true » : la prestation reste dans l'agenda et la caisse,
   mais le site des clientes ne la montre pas et le serveur refuse de la réserver en ligne (sql/76). */
(function () {
  const K = window.LOGI_PRESTA, SEAU = "photos-sites";
  let F = null;   /* la fiche ouverte */
  const st = document.createElement("style");
  st.textContent = `#E .pf-types{display:flex;gap:6px}
#E .pf-types button{flex:1;min-width:0;height:44px;padding:0 4px;border:1px solid rgba(30,28,27,.12);border-radius:99px;background:#fff;color:inherit;font:inherit;font-size:13px;white-space:nowrap;cursor:pointer;transition:background .18s,color .18s,transform .12s}
#E .pf-types button:active{transform:scale(.97)}
#E .pf-types button.on{background:var(--v-acc,#B5475E);color:#fff;border-color:transparent}
#E .pf-prix{margin-top:10px}
#E .pf-prix[hidden],#E .pf-propose[hidden],#E .pf-plus[hidden]{display:none!important}
#E .pf-lab{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin:14px 0 5px;font-size:12px;color:var(--v-doux,#776D64);text-align:left}
#E .pf-lab em{font-style:normal}
#E textarea.pf-texte{display:block;box-sizing:border-box;width:100%;height:96px;margin:0;padding:10px 13px;border:1px solid rgba(30,28,27,.12);border-radius:14px;background:#fff;color:inherit;font:inherit;font-size:16px;line-height:1.35;resize:none;outline:0}
#E .pf-propose{display:block;width:100%;margin-top:6px;padding:9px 12px;border:0;border-radius:14px;background:var(--v-rose,#F5E6E4);color:inherit;font:inherit;font-size:12.5px;line-height:1.35;text-align:left;cursor:pointer}
#E .pf-propose b{display:block;font-weight:500;margin-bottom:2px}
#E .pf-photos{display:flex;flex-wrap:wrap;gap:10px;padding-top:6px}
#E .pf-ph,#E .pf-plus{position:relative;flex:none;width:64px;height:64px;box-sizing:border-box}
#E .pf-ph img{width:100%;height:100%;object-fit:cover;border-radius:13px}
#E .pf-ph button{position:absolute;right:-13px;top:-13px;width:38px;height:38px;border:0;padding:0;background:none;display:grid;place-items:center;cursor:pointer}
#E .pf-ph button i{width:22px;height:22px;border-radius:50%;background:var(--v-acc,#B5475E);color:#fff;font:normal 400 14px/22px Jost,sans-serif;text-align:center}
#E .pf-plus{border:1.5px dashed rgba(30,28,27,.3);border-radius:13px;background:none;color:inherit;font:inherit;font-size:24px;cursor:pointer}
#E .pf-vu{margin-top:14px;padding:11px 13px;border-radius:16px;background:var(--v-rose,#F5E6E4);text-align:left}
#E .pf-vu>small{display:block;font-size:11.5px;color:var(--v-doux,#776D64);margin-bottom:4px}
#E .pf-vu>b{display:block;font-weight:500;font-size:14px;overflow-wrap:anywhere}
#E .pf-vu>span{display:block;font-size:13px;margin-top:2px}
#E .pf-vu>div{display:flex;gap:10px;margin-top:5px}
#E .pf-vu p{flex:1;min-width:0;margin:0;font-size:12.5px;line-height:1.4;color:#5d4a4d;overflow-wrap:anywhere}
#E .pf-vu img{flex:none;width:50px;height:50px;object-fit:cover;border-radius:11px}
#E .pf-vu img[hidden]{display:none}
/* 23/11 (Marie, D108) : la fiche tient sur l'écran, « Enregistrer » se voit sans descendre (maquettes/presta-enregistrer-2311) */
#E .fc:has(.pf-ligne) h3{font-size:22px;margin:0 0 2px}
#E .fc:has(.pf-ligne) .form{margin-top:8px!important;gap:0}
#E .fc:has(.pf-ligne) .form input{height:42px}
#E .fc:has(.pf-ligne) .pf-lab,#E .fc:has(.pf-ligne) .lab{margin:10px 0 5px!important}
#E .pf-ligne{display:flex;gap:8px;align-items:stretch}
#E .pf-ligne .pf-types{flex:1;min-width:0;gap:0;padding:3px;border:1px solid rgba(30,28,27,.12);border-radius:14px;background:#fff;box-sizing:border-box;height:44px}
#E .pf-ligne .pf-types button{height:36px;border:0;border-radius:11px;font-size:12.5px;background:none}
#E .pf-ligne .pf-types button.on{background:var(--v-acc,#B5475E)}
#E .pf-ligne .pf-prix{margin:0;flex:none;width:104px;position:relative}
#E .pf-ligne .pf-prix input{width:100%;height:44px;box-sizing:border-box;padding:0 26px 0 12px;border:1px solid rgba(30,28,27,.12);border-radius:14px;background:#fff;color:inherit;font:inherit;font-size:16px}
#E .pf-ligne .pf-prix span{position:absolute;right:11px;top:50%;transform:translateY(-50%);font-size:15px;color:var(--v-doux,#776D64);pointer-events:none}
#E .fc:has(.pf-ligne) .chips.ch-dur{gap:6px!important}
#E .fc:has(.pf-ligne) .chips.ch-dur .chip{min-height:0!important;height:38px;padding:0 2px!important;border-radius:12px!important;font-size:13px!important;justify-content:center}
#E .fc:has(.pf-ligne) textarea.pf-texte{height:62px;padding:8px 12px}
@media (max-width:350px){#E .fc:has(.pf-ligne) [data-cs-nom]::placeholder{font-size:14px}}   /* 23/12 : l'exemple tient en entier sur les petits téléphones */
#E .pf-magie{display:inline-flex;align-items:center;gap:6px;margin-top:7px;height:32px;padding:0 13px 0 10px;border:0;border-radius:16px;background:var(--v-rose,#F5E6E4);color:#8a2f50;font:inherit;font-size:13px;cursor:pointer;transition:transform .12s}
#E .pf-magie:active{transform:scale(.96)}
#E .pf-magie i{font-style:normal;color:var(--v-acc,#B03562);font-size:14px;display:inline-block;transition:transform .25s}
#E .pf-magie.tourne i{transform:rotate(72deg) scale(1.15)}
#E textarea.pf-texte.ecrit{animation:pf-ecrit .35s ease-out}
@keyframes pf-ecrit{from{color:transparent}}
#E .pf-phl{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-top:8px}
#E .pf-phl .pf-lab{margin:0!important}
#E .pf-phl .pf-photos{padding:0;gap:8px}
#E .pf-phl .pf-ph,#E .pf-phl .pf-plus{width:60px;height:60px;font-size:22px}   /* 24/12 : 42 → 60, sinon la croix couvrait le milieu : toucher la photo l'enlevait */
#E .pf-ph [data-pf-x]{width:34px;height:34px;z-index:1}
#E .pf-vu1{margin-top:12px;font-size:12px;color:var(--v-doux,#776D64);text-align:center;line-height:1.4;overflow-wrap:anywhere}
#E .pf-vu1 b{color:var(--noir,#1E1C1B);font-weight:500}
#E .fc:has(.pf-ligne) [data-cs-ok="presta"]{margin-top:12px!important}
#E .pf-moi{display:none;margin-top:14px}
#E .fc:has([data-cs-fam="plus"].on):has(.pf-ph) .pf-moi{display:block}   /* seulement une option, et seulement quand il y a une photo */
#E .pf-site{margin-top:12px}
#E .pf-site [hidden]{display:none!important}
#E :is(.pf-site,.pf-moi) .ligne{gap:12px}
#E :is(.pf-site,.pf-moi) .t span{overflow-wrap:anywhere}
#E :is(.pf-site,.pf-moi) .t span b{font-weight:500;color:var(--noir,#1E1C1B)}
/* 23/12 (Marie) : une option a aussi ses photos, en grand, juste avant « Sur mon site » : la cliente comprend « Nail art niveau 1 » d'un coup d'œil */
#E .fc:has([data-cs-fam="plus"].on) .pf-phl{display:block;margin-top:16px}
#E .fc:has([data-cs-fam="plus"].on) .pf-phl .pf-lab{font-size:16px;font-weight:500;color:inherit}
#E .pf-aide{margin:2px 0 12px;font-size:14px;line-height:1.35;text-align:left;color:var(--v-doux,#776D64)}
#E .fc:has([data-cs-fam="plus"].on) .pf-photos{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
#E .fc:has([data-cs-fam="plus"].on) :is(.pf-ph,.pf-plus){width:auto;height:auto;aspect-ratio:1}
#E .fc:has([data-cs-fam="plus"].on) .pf-ph img{position:absolute;inset:0;border-radius:16px}
#E .fc:has([data-cs-fam="plus"].on) .pf-ph button{right:-8px;top:-8px}
#E .fc:has([data-cs-fam="plus"].on) .pf-plus{border-radius:16px;font-size:28px}
/* 24/12 (Marie : « il faut qu'elle puisse agrandir, modifier ») : toucher une photo ouvre l'écran « Ta photo » (photo-cadre.js), en carré comme sur son site */
#E .pf-ph .pf-ed{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;background:none;display:block;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .1s ease-out}
#E .pf-ph .pf-ed:active{transform:scale(.97)}
#E .pf-ph .pf-ed i{display:none}
#E .fc:has([data-cs-fam="plus"].on) .pf-ph .pf-ed{right:0;top:0}
#E .fc:has([data-cs-fam="plus"].on) .pf-ph .pf-ed i{position:absolute;right:6px;bottom:6px;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.86);box-shadow:0 2px 8px rgba(0,0,0,.22)}
#E .pf-ph .pf-ed svg{width:15px;height:15px;fill:none;stroke:var(--n9-nuit,#1C2B4B);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
/* 20/12 (Marie, D356) : « Par taille » : une ligne par taille (prix, durée) ; le prix et la durée uniques se cachent */
#E .pf-ligne .pf-types button{padding:0 2px}
#E .tl-bloc{margin-top:2px}
#E .tl-bloc[hidden],#E .fc:has(.tl-bloc:not([hidden])) .tl-bloc+.lab,#E .fc:has(.tl-bloc:not([hidden])) .chips.ch-dur,#E .fc:has(.tl-bloc:not([hidden])) .du-plus{display:none!important}
#E .tl-l{display:grid;grid-template-columns:38px 1fr 1fr;gap:8px;align-items:center;margin-bottom:8px}
#E .tl-l>b{font-weight:600;font-size:16px;text-align:center}
#E .tl-ch{position:relative;display:block}
#E .tl-ch input{width:100%;height:44px;box-sizing:border-box;padding:0 40px 0 12px;border:1px solid rgba(30,28,27,.12);border-radius:14px;background:#fff;color:inherit;font:inherit;font-size:16px;outline:0}
#E .tl-ch span{position:absolute;right:12px;top:50%;transform:translateY(-50%);font-size:15px;color:var(--v-doux,#776D64);pointer-events:none}
#E .tl-aj{display:block;border:0;background:none;color:inherit;font:inherit;font-size:14px;text-decoration:underline;opacity:.75;padding:4px 0;cursor:pointer}
#E .tl-aide{font-size:12.5px;line-height:1.35;color:var(--v-doux,#776D64);margin:6px 0 0;text-align:left}
@media (prefers-reduced-motion:reduce){#E textarea.pf-texte.ecrit,#E .pf-magie i{animation:none;transition:none}}`;
  document.head.appendChild(st);

  const montantDe = v => { const s = String(v || "").replace(/[\s€]/g, "").replace(",", "."); return /^\d+(\.\d{1,2})?$/.test(s) ? +s : null; };
  const q = s => E.querySelector(".fc " + s);
  /* 23/12 (Marie : « je veux pas que le texte soit coupé ») : la case « C'est quoi ? » grandit avec le texte, on voit toujours tout.
     garde : un texte proposé ne la rétrécit pas, sinon « Une autre idée » bougerait sous le doigt ; elle rétrécit seulement quand on écrit dedans. */
  function grandit(z, garde) {
    if (!z || !z.isConnected || !z.offsetWidth) return;
    const avant = z.style.height ? z.offsetHeight : 0, f = z.closest(".feuille"), y = f ? f.scrollTop : 0;
    z.style.height = ""; const bord = z.offsetHeight - z.clientHeight, h = Math.max(z.offsetHeight, z.scrollHeight + bord, garde && z.value ? avant : 0);
    z.style.height = h + "px"; if (f && f.scrollTop !== y) f.scrollTop = y;
  }
  /* à l'ouverture, au retour d'« Une option » et si la largeur change (téléphone tourné) */
  const RO = window.ResizeObserver ? new ResizeObserver(l => l.forEach(x => { const z = x.target, w = z.offsetWidth; if (z._large !== w) { z._large = w; requestAnimationFrame(() => grandit(z)); } })) : null;
  const surveille = () => { const z = q("[data-pf-texte]"); if (!z) return; grandit(z); if (RO) { z._large = z.offsetWidth; RO.disconnect(); RO.observe(z); } };

  function haut(p, i) {
    const nouvelle = i < 0;
    const T0 = Array.isArray(p.tailles) ? p.tailles.filter(t => t && t.n) : [];
    F = { i, nom: p.nom, type: T0.length ? "taille" : nouvelle ? p.typePrix || "des" : K.type(p), choisi: !nouvelle || !!p.typePrix,   /* 23/11 : un petit plus « Déjà écrit » arrive en prix fixe */
      texteTouche: !nouvelle, avant: K.photos(p), photos: K.photos(p).map(url => ({ url })), cachee: p.cachee === true, moi: p.photosMoi === true,
      /* D356 : les tailles ; à l'ouverture, 4 tailles proposées (XS à L), le prix de base et sa durée, +5 € par taille */
      tailles: T0.length ? T0.map(t => ({ n: String(t.n), prix: t.prix == null ? "" : String(t.prix).replace(".", ","), duree: +t.duree || 60 }))
        : ["XS", "S", "M", "L"].map((n, k) => { const b = montantDe(p.prix); return { n, prix: b == null ? "" : String(b + 5 * k).replace(".", ","), duree: (+p.duree || 60) + (k > 1 ? 15 * (k - 1) : 0) }; }) };
    const t = (id, mot) => `<button type="button" data-pf-t="${id}" class="${F.type === id ? "on" : ""}" aria-pressed="${F.type === id}">${mot}</button>`;
    return `<div class="pf-lab"><span>Ton prix</span></div><div class="pf-ligne"><div class="pf-types">${t("des", "À partir de")}${t("fixe", "Fixe")}${t("devis", "Sur devis")}${t("taille", "Par taille")}</div>
      <label class="pf-prix"${F.type === "devis" || F.type === "taille" ? " hidden" : ""}><input data-cs-prix value="${p.prix == null ? "" : K.esc(String(p.prix).replace(".", ","))}" placeholder="55" inputmode="decimal" aria-label="Prix en euros"><span>€</span></label></div>
      <div class="tl-bloc"${F.type === "taille" ? "" : " hidden"}>${lignesT()}</div>`;
  }
  function bas(p) {
    const d = String(p.detail || "").slice(0, K.MAX);
    requestAnimationFrame(surveille);   /* la fiche vient d'être posée */
    return `<div class="pf-lab"><span>C’est quoi ? · facultatif</span><em data-pf-n>${d.length} / ${K.MAX}</em></div>
      <textarea class="pf-texte" data-pf-texte maxlength="${K.MAX}" placeholder="En une phrase, ce que ta cliente va avoir.">${K.esc(d)}</textarea>
      <button type="button" class="pf-magie" data-pf-prop><i>✨</i><span>${d.trim() ? "Une autre idée" : "Écris-le pour moi"}</span></button>
      <div class="pf-phl"><div class="pf-lab"><span>${K.estPlus(p) ? "Montre-lui en photo" : `Photos · facultatif, ${K.MAX_PHOTOS} au plus`}</span></div>${K.estPlus(p) ? `<p class="pf-aide">Facultatif, ${K.MAX_PHOTOS} au plus. Ta cliente les voit quand elle touche cette option en réservant. Mets plutôt tes photos à toi.</p>` : ""}<div class="pf-photos">${vignettes()}</div>
      <div class="liste pf-moi"><div class="ligne"><div class="t">C’est mon travail<span>Ta cliente lira : <b data-pf-mv>${K.esc(phrase())}</b></span></div><button type="button" class="sw${F.moi ? " on" : ""}" data-pf-moi role="switch" aria-checked="${F.moi}" aria-label="C’est mon travail"></button></div></div></div><input type="file" accept="image/*" multiple hidden data-pf-file>
      <div class="liste pf-site"><div class="ligne"><div class="t">Sur mon site<span data-pf-oui${F.cachee ? " hidden" : ""}>Ta cliente verra : <b data-pf-vn>${K.esc(p.nom || "Ta prestation")}</b>, <span data-pf-vp>${K.esc(p.nom ? K.meta({ ...p, duree: +p.duree || 60 }) : "")}</span></span><span data-pf-non${F.cachee ? "" : " hidden"}>Cachée : tes clientes ne la voient pas. Toi, tu la mets dans ton Planning.</span></div><button type="button" class="sw${F.cachee ? "" : " on"}" data-pf-site role="switch" aria-checked="${!F.cachee}" aria-label="Sur mon site"></button></div></div>`;
  }
  /* D356 : un prix vide = cette taille n'est pas gardée */
  function lignesT() {
    return `<div class="pf-lab"><span>Tes tailles : un prix et une durée pour chacune</span></div>` + F.tailles.map((t, k) => `<div class="tl-l"><b>${K.esc(t.n)}</b>
      <label class="tl-ch"><input data-pf-tp="${k}" value="${K.esc(t.prix)}" placeholder="—" inputmode="decimal" aria-label="Prix ${K.esc(t.n)} en euros"><span>€</span></label>
      <label class="tl-ch"><input data-pf-td="${k}" value="${t.duree}" inputmode="numeric" aria-label="Durée ${K.esc(t.n)} en minutes"><span>min</span></label></div>`).join("")
      + (F.tailles.length < 8 ? `<button type="button" class="tl-aj" data-pf-tadd>+ Ajouter une taille</button>` : "")
      + `<p class="tl-aide">Ta cliente choisit sa taille en réservant. Le prix et la durée suivent tout seuls.</p>`;
  }
  const NOMS_T = ["XS", "S", "M", "L", "XL", "XXL", "XXXL"];
  const taillesOk = () => F.tailles.map(t => ({ n: t.n, prix: montantDe(t.prix), duree: Math.round(+t.duree) })).filter(t => t.prix != null && t.duree >= 5 && t.duree <= 720);
  /* 24/12 : « C'est mon travail » : la phrase que sa cliente lira au-dessus des photos (la même fonction que le site) */
  const phrase = () => { let b = null; try { b = JSON.parse(localStorage.getItem("loginail-brouillon")); } catch (e) {} return K.phrasePhotos({ photosMoi: F.moi }, b); };
  function vignettes() {
    return F.photos.map((p, k) => `<div class="pf-ph"><button type="button" class="pf-ed" data-pf-ed="${k}" aria-label="Agrandir ou recadrer la photo ${k + 1}"><img src="${K.esc(p.url)}" alt=""><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 5.5l3 3M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/></svg></i></button><button type="button" data-pf-x="${k}" aria-label="Retirer la photo"><i>×</i></button></div>`).join("")
      + `<button type="button" class="pf-plus" data-pf-plus aria-label="Ajouter une photo"${F.photos.length >= K.MAX_PHOTOS ? " hidden" : ""}>+</button>`;
  }
  const redessine = () => { if (q(".pf-photos")) q(".pf-photos").innerHTML = vignettes(); maj(); };
  /* l'écran « Ta photo » : p = une photo déjà là, ou rien pour une nouvelle (« Annuler » = elle n'est pas ajoutée) */
  async function cadre(p, neuve) {
    const fiche = F, r = await window.PHOTO_CADRE.ouvre({ forme: "carre", titre: "Ta photo", src: neuve || p.orig || p.url, cadrage: neuve ? null : p.cadrage, neuve: !!neuve });
    if (!r || fiche !== F) return;
    const n = { url: r.url, neuve: true, orig: r.orig, cadrage: r.cadrage }, k = p ? fiche.photos.indexOf(p) : fiche.photos.length;
    if (k < 0) return;
    if (r.enleve) { if (p) fiche.photos.splice(k, 1); } else if (k < K.MAX_PHOTOS) fiche.photos[k] = n;
    redessine();
  }
  function maj(ecrit) {
    if (!F || !q("[data-pf-texte]")) return;
    const nom = q("[data-cs-nom]").value.trim(), zone = q("[data-pf-texte]"), prop = (K.proposeTous ? K.proposeTous(nom)[0] : K.propose(nom)) || "";
    if (!F.choisi && nom) F.type = K.typeConseille(nom);
    if (!F.texteTouche) zone.value = prop;   /* nouvelle prestation : le texte s'écrit tout seul */
    E.querySelectorAll(".fc [data-pf-t]").forEach(b => { const on = b.dataset.pfT === F.type; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    q(".pf-prix").hidden = F.type === "devis" || F.type === "taille";
    const bl = q(".tl-bloc"); if (bl) bl.hidden = F.type !== "taille";
    const m = montantDe(q("[data-cs-prix]").value), d = q("[data-cs-d].on");
    grandit(zone, ecrit !== true);
    q("[data-pf-n]").textContent = `${zone.value.length} / ${K.MAX}`;
    q("[data-pf-prop] span").textContent = zone.value.trim() ? "Une autre idée" : "Écris-le pour moi";
    q("[data-pf-vn]").textContent = nom || "Ta prestation";
    const T = taillesOk();
    q("[data-pf-vp]").textContent = F.type === "taille" ? (T.length ? `dès ${K.prix({ prix: Math.min(...T.map(t => t.prix)) })}, ${T.length} taille${T.length > 1 ? "s" : ""}` : "Il manque le prix des tailles")
      : F.type !== "devis" && m == null ? "Il manque le prix"
      : K.meta({ duree: d ? +d.dataset.csD : 60, prix: F.type === "devis" ? null : m, typePrix: F.type });
  }

  addEventListener("click", e => {
    if (!F || !e.target.closest || !q("[data-pf-texte]")) return;
    const t = e.target.closest("[data-pf-t],[data-pf-prop],[data-pf-x],[data-pf-ed],[data-pf-plus],[data-pf-site],[data-pf-moi],[data-pf-tadd]");
    if (!t) { if (e.target.closest("[data-cs-d]")) setTimeout(maj); return; }
    e.preventDefault(); e.stopPropagation();
    if (t.hasAttribute("data-pf-site")) {
      F.cachee = !F.cachee; t.classList.toggle("on", !F.cachee); t.setAttribute("aria-checked", String(!F.cachee));
      q("[data-pf-oui]").hidden = F.cachee; q("[data-pf-non]").hidden = !F.cachee; return;
    }
    if (t.hasAttribute("data-pf-moi")) {
      F.moi = !F.moi; t.classList.toggle("on", F.moi); t.setAttribute("aria-checked", String(F.moi)); q("[data-pf-mv]").textContent = phrase(); return;
    }
    if (t.hasAttribute("data-pf-tadd")) {
      const der = F.tailles[F.tailles.length - 1], k = der ? NOMS_T.indexOf(der.n) : -1, mt = der ? montantDe(der.prix) : null;
      F.tailles.push({ n: NOMS_T[k + 1] || "Taille " + (F.tailles.length + 1), prix: mt == null ? "" : String(mt + 5).replace(".", ","), duree: der ? +der.duree + 15 : 60 });
      q(".tl-bloc").innerHTML = lignesT(); maj(); return;
    }
    if (t.dataset.pfT) { F.type = t.dataset.pfT; F.choisi = true;
      /* D356 : tailles encore sans prix : on part du prix et de la durée déjà écrits (+5 € et +15 min à partir de M) */
      const base = montantDe(q("[data-cs-prix]").value), dd = q("[data-cs-d].on"), d0 = dd ? +dd.dataset.csD : 60;
      if (F.type === "taille" && base != null && F.tailles.every(x => montantDe(x.prix) == null)) {
        F.tailles.forEach((x, k) => { x.prix = String(base + 5 * k).replace(".", ","); x.duree = d0 + (k > 1 ? 15 * (k - 1) : 0); });
        q(".tl-bloc").innerHTML = lignesT();
      } }
    else if (t.hasAttribute("data-pf-prop")) {
      const z = q("[data-pf-texte]"), l = K.proposeTous ? K.proposeTous(q("[data-cs-nom]").value) : [K.propose(q("[data-cs-nom]").value)].filter(Boolean);
      if (l.length) { const k = l.indexOf(z.value.trim()); z.value = l[k < 0 && !z.value.trim() ? 0 : (k + 1) % l.length]; }
      F.texteTouche = true; z.classList.remove("ecrit"); void z.offsetWidth; z.classList.add("ecrit");
      t.classList.add("tourne"); setTimeout(() => t.classList.remove("tourne"), 260);
    }
    else if (t.hasAttribute("data-pf-ed")) { const p = F.photos[+t.dataset.pfEd]; if (p && window.PHOTO_CADRE) cadre(p); return; }
    else if (t.hasAttribute("data-pf-plus")) return q("[data-pf-file]").click();
    else { F.photos.splice(+t.dataset.pfX, 1); q(".pf-photos").innerHTML = vignettes(); }
    maj();
  }, true);
  document.addEventListener("input", e => {
    if (F && e.target.matches("[data-pf-tp],[data-pf-td]")) { const x = e.target, k = +(x.dataset.pfTp ?? x.dataset.pfTd); if (F.tailles[k]) F.tailles[k][x.dataset.pfTp != null ? "prix" : "duree"] = x.value; return maj(); }
    if (!F || !e.target.matches("[data-cs-nom],[data-cs-prix],[data-pf-texte]")) return;
    const ici = e.target.matches("[data-pf-texte]"); if (ici) F.texteTouche = true;
    maj(ici);
  });
  document.addEventListener("change", async e => {
    if (!F || !e.target.matches("[data-pf-file]")) return;
    const fiche = F, fs = [...e.target.files].slice(0, K.MAX_PHOTOS - F.photos.length); e.target.value = "";
    let rate = 0; const P = window.PHOTO_CADRE;
    /* une seule photo : elle la place et l'agrandit tout de suite ; plusieurs : elles arrivent toutes, elle touche celle qu'elle veut reprendre */
    if (P && fs.length === 1) { const o = await P.enImage(fs[0], 1800); if (fiche !== F) return; return o ? cadre(null, o) : dit("Cette photo ne s’ouvre pas, essaies-en une autre"); }
    for (const f of fs) {
      try { const d = await K.reduit(f, 1000, 330000), orig = P && await P.enImage(f, 1800); if (fiche.photos.length < K.MAX_PHOTOS) fiche.photos.push({ url: d, neuve: true, orig }); } catch (err) { rate++; }
    }
    if (fiche !== F || !q(".pf-photos")) return;
    redessine();
    if (rate) dit("Cette photo ne s’ouvre pas, essaies-en une autre");
  });

  /* le chemin d'une photo à elle dans le coffre (rien d'autre ne peut être effacé) */
  const chemin = u => { const m = String(u).match(/\/photos-sites\/([^?#]+)/); return m && S.user && m[1].startsWith(S.user.id + "/") ? m[1] : null; };
  async function efface(urls) {
    const l = (urls || []).map(chemin).filter(Boolean); if (!l.length) return;
    try { await sb.storage.from(SEAU).remove(l); } catch (e) { console.warn(e); }
  }
  /* → { erreur } ou { champs, menage } ; contenu.js écrit la liste, puis appelle menage() */
  async function prepare() {
    const f = F; if (!f || !q("[data-pf-texte]")) return { erreur: "Rouvre la prestation" };
    const T = f.type === "taille" ? taillesOk() : [];
    if (f.type === "taille" && !T.length) return { erreur: "Écris le prix d’au moins une taille" };
    const prix = f.type === "devis" ? null : f.type === "taille" ? Math.min(...T.map(t => t.prix)) : montantDe(q("[data-cs-prix]").value), detail = q("[data-pf-texte]").value.trim().slice(0, K.MAX);
    if (f.type !== "devis" && prix == null) return { erreur: "Écris ton prix, ou touche « Sur devis »" };
    const gardees = f.photos.slice(), neuves = gardees.filter(p => p.neuve), envoyees = [], urls = [];
    if (neuves.length && navigator.onLine === false) return { erreur: "Pas de connexion : réessaie avec internet" };
    try {
      for (const p of gardees) {
        if (!p.neuve) { urls.push(p.url); continue; }
        const ch = `${S.user.id}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`, seau = sb.storage.from(SEAU);
        const { error } = await seau.upload(ch, K.enBlob(p.url), { contentType: "image/jpeg", cacheControl: "31536000", upsert: false });
        if (error) throw error;
        const u = seau.getPublicUrl(ch).data.publicUrl; envoyees.push(u); urls.push(u);
      }
    } catch (err) { console.error(err); await efface(envoyees); return { erreur: "La photo n’est pas passée, réessaie" }; }
    /* D356 : par taille = « à partir de » le plus petit prix, la plus courte durée ; contenu.js écrit une prestation par taille (tailleDe) */
    const parT = f.type === "taille" ? { tailles: T, duree: Math.min(...T.map(t => t.duree)) } : { tailles: undefined };
    return { champs: { prix, typePrix: f.type === "devis" ? null : f.type === "taille" ? "des" : f.type, detail, photosPresta: urls, photosMoi: f.moi && urls.length && q('[data-cs-fam="plus"].on') ? true : undefined, cachee: f.cachee, ...parT },
      menage: () => efface(f.avant.filter(u => !urls.includes(u))), annule: () => efface(envoyees) };
  }
  /* supprimer son compte : toutes ses photos partent avec (RGPD) — celles du site, et celles de ses clientes
     rangées dans photos-clientes/<elle>/<cliente>/ (les lignes partent toutes seules, pas les fichiers) */
  async function effaceClientes() {
    const seau = sb.storage.from("photos-clientes"), moi = S.user.id, dossiers = [];
    for (let de = 0; de < 10000; de += 100) {
      const { data, error } = await seau.list(moi, { limit: 100, offset: de }); if (error) throw error;
      (data || []).forEach(x => dossiers.push(x));
      if (!data || data.length < 100) break;
    }
    for (const d of dossiers) {
      const base = `${moi}/${d.name}`;
      if (d.id) { const { error } = await seau.remove([base]); if (error) throw error; continue; }   /* un fichier */
      for (let n = 0; n < 100; n++) {
        const { data, error } = await seau.list(base, { limit: 100 }); if (error) throw error;
        if (!data || !data.length) break;
        const r = await seau.remove(data.map(x => `${base}/${x.name}`)); if (r.error) throw r.error;
      }
    }
  }
  async function effaceTout() {
    try { await effaceClientes(); } catch (e) { console.warn(e); return false; }
    try {
      const seau = sb.storage.from(SEAU);
      for (let n = 0; n < 10; n++) {
        const { data, error } = await seau.list(S.user.id, { limit: 100 }); if (error) return false; if (!data || !data.length) return true;
        const r = await seau.remove(data.map(x => `${S.user.id}/${x.name}`)); if (r.error) return false;
      }
      return true;
    } catch (e) { console.warn(e); return false; }
  }
  window.__prestaFiche = { haut, bas, prepare, efface, effaceTout };
  /* 20/12 (D356) : les prestations des tailles, écrites dans la liste du site juste après leur prestation (contenu.js) */
  const enleve = (b, nom) => { if (!nom || !b) return; b.prestations = (b.prestations || []).filter(x => !(x && x.tailleDe && x.tailleDe === nom)); };
  window.__tailles = { enleve,
    ecrit(b, p, ancien) {
      enleve(b, ancien); enleve(b, p.nom);
      if (!Array.isArray(p.tailles) || !p.tailles.length) return;
      const k = b.prestations.indexOf(p); if (k < 0) return;
      b.prestations.splice(k + 1, 0, ...p.tailles.map(t => Object.assign({ nom: `${p.nom} ${t.n}`, duree: +t.duree || 60, prix: t.prix, typePrix: "fixe", famille: "presta", tailleDe: p.nom, taille: t.n },
        p.cachee === true ? { cachee: true } : {})));
    } };
})();
