/* ===== 05/12 (Marie) : LE VERNIS DE CHAQUE PHOTO, côté site. Quand la cliente ouvre une photo en grand (.grand), elle voit
   le vernis noté par la pro dans l'appli : rond de la couleur + nom + marque. Rien si la pro n'a rien noté.
   Lu dans les données du site (BR.photos[i].vernis = { c, nom, ref }) ; dans l'aperçu de l'appli, aussi dans le brouillon du téléphone.
   Le même fichier est dans loginail-app (aperçu dans l'appli) et loginail-site (le vrai site) : changer les deux. Chargé en bas de pret.html. */
(function () {
  const ech = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const couleurOk = c => /^#[0-9a-f]{6}$/i.test(String(c || ""));
  /* une photo se reconnaît à son adresse, sans le début (../, https://loginail.fr/…) */
  const cle = u => { u = String(u || ""); if (u.startsWith("data:")) return u; const m = u.match(/loginail-site\/(.*)$/); return m ? m[1] : u.replace(/^(\.\.\/|\.\/|https?:\/\/[^/]+\/)/, ""); };
  const listes = () => { const L = []; try { if (typeof BR !== "undefined" && BR && BR.photos) L.push(BR.photos); } catch (_) {}
    /* le vrai site d'un salon (?s=…) ne lit que ses propres données, jamais le brouillon du téléphone qui le regarde */
    if (!/[?&]s=/.test(location.search)) try { const b = JSON.parse(localStorage.getItem("loginail-brouillon") || "null"); if (b && b.photos) L.push(b.photos); } catch (_) {} return L; };
  const vernisDe = u => { const k = cle(u); for (const L of listes()) for (const p of L) if (p && p.vernis && cle(p.url) === k) return p.vernis; return null; };
  const st = document.createElement("style");
  st.textContent = `.vp-leg{position:absolute;left:50%;bottom:96px;z-index:3;transform:translate(-50%,8px);display:flex;align-items:center;gap:10px;padding:9px 16px 9px 9px;border-radius:30px;background:rgba(20,19,18,.72);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:#F6F3EF;font:14px/1.25 Jost,-apple-system,sans-serif;white-space:nowrap;opacity:0;transition:opacity .3s,transform .35s cubic-bezier(.2,.7,.2,1);pointer-events:none;max-width:calc(100% - 40px);box-sizing:border-box}
.vp-leg.on{opacity:1;transform:translate(-50%,0)}
.vp-leg i{flex:none;width:26px;height:26px;border-radius:50%;border:2px solid rgba(246,243,239,.9)}
.vp-leg span{min-width:0}.vp-leg b{font-weight:500;display:block;overflow:hidden;text-overflow:ellipsis}.vp-leg small{display:block;font-size:12px;opacity:.75;overflow:hidden;text-overflow:ellipsis}
@media (prefers-reduced-motion:reduce){.vp-leg{transition:none}}`;
  document.head.appendChild(st);
  const relie = () => { document.querySelectorAll(".grand").forEach(g => { if (g.dataset.vp) return; const im = g.querySelector("img"); if (!im) return; g.dataset.vp = "1";
      const leg = document.createElement("div"); leg.className = "vp-leg"; leg.setAttribute("aria-live", "polite"); g.appendChild(leg);
      const maj = () => { const v = g.classList.contains("on") && vernisDe(im.getAttribute("src"));
        if (v && (v.nom || couleurOk(v.c))) { leg.innerHTML = `${couleurOk(v.c) ? `<i style="background:${v.c}"></i>` : ""}<span><b>${ech(v.nom || "Vernis")}</b>${v.ref ? `<small>${ech(v.ref)}</small>` : ""}</span>`; leg.classList.add("on"); }
        else leg.classList.remove("on"); };
      new MutationObserver(maj).observe(im, { attributes: true, attributeFilter: ["src"] });
      new MutationObserver(maj).observe(g, { attributes: true, attributeFilter: ["class"] }); maj(); }); };
  /* style 2 (photos « une par une », .up-piste) et stories (.story) : la photo ne s'ouvre pas en grand,
     alors la légende est posée en bas à gauche de chaque photo, et défile avec elle */
  const posTag = (im, tg) => { tg.style.left = (im.offsetLeft + 12) + "px"; tg.style.top = (im.offsetTop + im.offsetHeight - tg.offsetHeight - 12) + "px";
    if (im.closest(".story")) tg.style.opacity = im.classList.contains("on") ? "" : "0"; };
  const etiquettes = () => { document.querySelectorAll(".up-piste>img,.story>img").forEach(im => {
      let tg = im._vpTag; const v = vernisDe(im.getAttribute("src"));
      if (!v || !(v.nom || couleurOk(v.c))) { if (tg) { tg.remove(); im._vpTag = null; } return; }
      if (!tg || !tg.isConnected) { const pa = im.parentElement; if (getComputedStyle(pa).position === "static") pa.style.position = "relative";
        tg = im._vpTag = document.createElement("div"); tg.className = "vp-leg vp-tag on"; pa.appendChild(tg); }
      tg.innerHTML = `${couleurOk(v.c) ? `<i style="background:${v.c}"></i>` : ""}<span><b>${ech(v.nom || "Vernis")}</b>${v.ref ? `<small>${ech(v.ref)}</small>` : ""}</span>`;
      tg.style.maxWidth = Math.max(120, im.offsetWidth - 24) + "px"; posTag(im, tg); }); };
  const st2 = document.createElement("style");
  st2.textContent = `.vp-leg.vp-tag,.vp-leg.vp-tag.on{bottom:auto;transform:none;opacity:1;padding:6px 12px 6px 6px;gap:8px;font-size:13px;transition:opacity .6s}
.vp-tag i{width:20px;height:20px}.vp-tag small{font-size:11px}`;
  document.head.appendChild(st2);
  relie(); etiquettes();
  /* le site se dessine parfois après ce fichier (et change de style dans Personnaliser) : on relie les nouvelles photos */
  let _tt; const plusTard = () => { clearTimeout(_tt); _tt = setTimeout(etiquettes, 120); };
  new MutationObserver(ms => { if (document.querySelector(".grand:not([data-vp])")) relie();
      if (ms.some(m => m.type === "childList" && [...m.addedNodes].some(n => n.nodeType === 1 && !n.classList.contains("vp-leg"))) || ms.some(m => m.type === "attributes" && m.target.closest && m.target.closest(".story"))) plusTard(); })
    .observe(document.body || document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
  addEventListener("resize", plusTard); addEventListener("load", plusTard);
})();
