/* ===== 05/12 (Marie : « Oui, ajoute-la », puis « ok met en ligne ») : LE VERNIS DE CHAQUE PHOTO.
   Dans « Photos de mes ongles », la pro touche une photo → feuille « Le vernis de cette photo » :
   elle touche un ongle, l'appli prend la couleur et propose un nom (qu'elle peut changer) ; « Marque et référence » facultatif.
   Rangé dans la photo : b.photos[i].vernis = { c: "#rrggbb", nom, ref, x, y } (x, y = l'endroit touché, de 0 à 1).
   Le brouillon part tout seul dans le coffre (pousseSite, app2.js). Le site l'affiche quand la cliente ouvre la photo en grand
   (loginail-creer/vernis-photo-site.js). Maquette : maquettes/vernis-photo-0512/ du dossier Loginail. Chargé après app2.js. */
(function () {
  const lit = () => { try { return JSON.parse(localStorage.getItem("loginail-brouillon")) || {}; } catch (_) { return {}; } };
  const ecrit = b => { try { localStorage.setItem("loginail-brouillon", JSON.stringify(b)); return true; } catch (_) { try { dit("Pas assez de place sur le téléphone"); } catch (x) {} return false; } };
  const ech = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const src = u => { u = String(u || ""); return u.startsWith("..") ? u.slice(1) : u; };
  const couleurOk = c => /^#[0-9a-f]{6}$/i.test(String(c || ""));

  /* ---------- les noms de couleurs de vernis (le plus proche est proposé) ---------- */
  const NOMS = [["Rouge", "#C3112B"], ["Rouge cerise", "#9E0F2A"], ["Bordeaux", "#5E1224"], ["Prune", "#4A1F3A"], ["Rose bonbon", "#F07AA6"], ["Rose poudré", "#E3B3B5"],
    ["Vieux rose", "#B97880"], ["Fuchsia", "#D3207A"], ["Corail", "#F2715A"], ["Orange", "#EE7A22"], ["Pêche", "#F4B79A"], ["Jaune", "#F2D04A"],
    ["Nude", "#D8B49C"], ["Beige", "#E6D2BD"], ["Caramel", "#B07A4F"], ["Chocolat", "#4E2E22"], ["Blanc laiteux", "#F2EDE6"], ["Blanc", "#FBFBFB"],
    ["Noir", "#151515"], ["Gris", "#8C8C90"], ["Vert sauge", "#9DB09A"], ["Vert", "#2F7A4A"], ["Vert sapin", "#1D3B2C"], ["Bleu ciel", "#9CC8EA"],
    ["Bleu", "#2B5FB8"], ["Bleu nuit", "#1A2550"], ["Lilas", "#C4AEDB"], ["Violet", "#6A3D9A"], ["Doré", "#C9A34E"], ["Argent", "#C7C9CC"]];
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const lab = ([r, g, b]) => { const f = v => { v /= 255; return v > .04045 ? Math.pow((v + .055) / 1.055, 2.4) : v / 12.92; }; const R = f(r), G = f(g), B = f(b);
    const X = (R * .4124 + G * .3576 + B * .1805) / .95047, Y = R * .2126 + G * .7152 + B * .0722, Z = (R * .0193 + G * .1192 + B * .9505) / 1.08883;
    const t = v => v > .008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116; return [116 * t(Y) - 16, 500 * (t(X) - t(Y)), 200 * (t(Y) - t(Z))]; };
  const nomDe = h => { const a = lab(rgb(h)); let m = 1e9, n = ""; NOMS.forEach(([nm, c]) => { const b = lab(rgb(c)), d = (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2; if (d < m) { m = d; n = nm; } }); return n; };
  const hex = (r, g, b) => "#" + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, "0")).join("");

  const st = document.createElement("style");
  st.textContent = `/* 05/12 (Marie : croix en double) : la croix des photos = un X dessiné, plus la lettre « × » */
.vp-t [data-a="ph-x"]{font-size:0!important;color:#fff!important}
.vp-t [data-a="ph-x"]::before{content:"";position:absolute;inset:0;margin:auto;width:10px;height:10px;background:currentColor;-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 14 14'%3E%3Cpath d='M2 2l10 10M12 2L2 12' stroke='black' stroke-width='2.2' stroke-linecap='round'/%3E%3C/svg%3E") center/contain no-repeat}
.vp-g{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.vp-t{position:relative;aspect-ratio:1;border-radius:12px;overflow:hidden;background:#EFEAE4;cursor:pointer}
.vp-t img{width:100%;height:100%;object-fit:cover;display:block}
.vp-t .vp-d{position:absolute;left:6px;bottom:6px;width:20px;height:20px;border-radius:50%;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.3)}
.vp-ph{position:relative;margin:14px auto 0;border-radius:18px;overflow:hidden;background:#EFEAE4;touch-action:manipulation;cursor:crosshair;width:fit-content;max-width:100%;min-height:120px;min-width:120px}
.vp-ph canvas{display:block;max-width:100%}
.vp-vise{position:absolute;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 10px rgba(0,0,0,.35);pointer-events:none;transform:scale(0);transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
.vp-vise.on{transform:scale(1)}
.vp-aide{text-align:center;font-size:14px;color:#6B7280;margin:10px 0 14px}
.vp-coul{display:flex;align-items:center;gap:12px;margin-bottom:10px}
.vp-rond{flex:none;width:44px;height:44px;border-radius:50%;border:2px dashed rgba(28,43,75,.25);box-sizing:border-box;transition:background .2s}
.vp-rond.plein{border:2px solid #fff;box-shadow:0 0 0 1px rgba(28,43,75,.15)}
.vp-in{flex:1;min-width:0;box-sizing:border-box;width:100%;font:17px Jost,-apple-system,sans-serif;color:inherit;padding:13px 14px;border-radius:14px;border:1px solid rgba(28,43,75,.14);background:#fff;outline:none}
.vp-in:focus{border-color:rgba(28,43,75,.45)}
.vp-lab{display:block;font-size:13px;color:#6B7280;margin:4px 2px 6px}
@media (prefers-reduced-motion:reduce){.vp-vise{transition:none}}`;
  document.head.appendChild(st);

  /* ---------- 1 · la grille « Photos de mes ongles » : on touche une photo pour noter son vernis ---------- */
  MSF["ms-photos"] = () => { const b = lit(), L = (b.photos || []).map((p, i) => [p, i]).filter(x => x[1] !== b.salon);
    return `<h3>Photos de mes ongles</h3><div class="sous">Elles s’affichent dans « Réalisations » sur ton site.${L.length ? "<br>Touche une photo pour noter son vernis." : ""}</div>
    <div class="vp-g">${L.map(([p, i]) => `<div class="vp-t" data-vp="${i}"><img src="${ech(src(p.url))}" alt="">${p.vernis && couleurOk(p.vernis.c) ? `<span class="vp-d" style="background:${p.vernis.c}"></span>` : ""}<button data-a="ph-x" data-i="${i}" aria-label="Enlever" style="position:absolute;top:4px;right:4px;width:26px;height:26px;border-radius:50%;border:0;background:rgba(30,28,27,.75);color:#fff;font-size:15px;line-height:26px;padding:0;cursor:pointer">×</button></div>`).join("")}</div>
    <input type="file" accept="image/*" multiple hidden id="ph-in"><button class="btn" data-a="ph-ajout" style="margin-top:14px">Ajouter des photos</button>`; };

  /* ---------- 2 · la feuille « Le vernis de cette photo » ---------- */
  let ICI = null;   /* { i, url, c, x, y } : la photo ouverte et la couleur prise */
  const feuille = i => { const p = (lit().photos || [])[i]; if (!p) return; const v = p.vernis || {}, c0 = couleurOk(v.c) ? v.c : "";
    ICI = { i, url: p.url, c: c0, x: v.x, y: v.y };
    ouvre(`<h3>Le vernis de cette photo</h3><div class="sous">Facultatif · tes clientes le voient en ouvrant la photo sur ton site</div>
      <div class="vp-ph"><canvas width="10" height="10"></canvas><span class="vp-vise"></span></div>
      <div class="vp-aide">Touche un ongle : l’appli prend sa couleur</div>
      <div class="vp-coul"><span class="vp-rond${c0 ? " plein" : ""}" style="${c0 ? "background:" + c0 : ""}"></span><input class="vp-in" data-vp-nom value="${ech(v.nom)}" placeholder="Nom de la couleur" maxlength="40" autocapitalize="sentences"></div>
      <label class="vp-lab">Marque et référence <small>(facultatif)</small></label><input class="vp-in" data-vp-ref value="${ech(v.ref)}" placeholder="ex. OPI, Big Apple Red" maxlength="60" autocapitalize="sentences">
      <button class="btn" data-vp-ok style="width:100%;margin-top:16px">Enregistrer</button>
      <button class="btn clair" ${c0 || v.nom || v.ref ? "data-vp-x" : "data-vp-retour"} style="width:100%;margin-top:9px">${c0 || v.nom || v.ref ? "Retirer le vernis" : "Plus tard"}</button>`);
    const cv = document.querySelector(".vp-ph canvas"), im = new Image();
    if (/^https?:/.test(src(p.url))) im.crossOrigin = "anonymous";   /* loginail.fr et le coffre autorisent la lecture des couleurs */
    im.onload = () => { if (!cv.isConnected) return; const box = (cv.closest(".fc") || document.body).clientWidth - 8 || 340, k = Math.min(box / im.width, 300 / im.height);
      cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k); cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
      /* l'endroit touché la dernière fois : le rond reste posé sur l'ongle */
      if (c0 && v.x != null && v.y != null) { const vi = cv.parentElement.querySelector(".vp-vise"); vi.style.left = v.x * cv.offsetWidth + "px"; vi.style.top = v.y * cv.offsetHeight + "px"; vi.style.background = c0; vi.classList.add("on"); } };
    im.onerror = () => { const a = document.querySelector(".vp-aide"); if (a) a.textContent = "Photo introuvable : écris simplement le nom de la couleur"; };
    im.src = src(p.url); };

  const prend = (cv, x, y) => { let d; try { d = cv.getContext("2d", { willReadFrequently: true }).getImageData(Math.max(0, x - 3), Math.max(0, y - 3), 7, 7).data; } catch (_) { return ""; }
    let r = 0, g = 0, b = 0, n = 0; for (let k = 0; k < d.length; k += 4) { if (d[k + 3] < 200) continue; r += d[k]; g += d[k + 1]; b += d[k + 2]; n++; } return n ? hex(r / n, g / n, b / n) : ""; };
  const retour = () => { ICI = null; ouvre(MSF["ms-photos"]()); };
  /* la photo ouverte, retrouvée par son adresse (si une photo a été enlevée entre-temps, on ne se trompe pas de photo) */
  const laPhoto = b => { const L = b.photos || [], p = L[ICI.i]; return p && p.url === ICI.url ? p : L.find(q => q && q.url === ICI.url); };

  document.addEventListener("click", e => {
    const el = e.target.closest ? e.target : null; if (!el) return;
    const t = el.closest("[data-vp]");
    if (t && !el.closest("[data-a]")) { e.stopPropagation(); feuille(+t.dataset.vp); return; }
    if (!ICI) return;
    const ph = el.closest(".vp-ph");
    if (ph) { e.stopPropagation(); const cv = ph.querySelector("canvas"), r = cv.getBoundingClientRect(); if (cv.width < 20) return;
      const x = Math.round((e.clientX - r.left) * cv.width / r.width), y = Math.round((e.clientY - r.top) * cv.height / r.height), c = prend(cv, x, y);
      if (!c) { const a = document.querySelector(".vp-aide"); if (a) a.textContent = "Couleur illisible sur cette photo : écris simplement son nom"; return; }
      const vi = ph.querySelector(".vp-vise"); vi.style.left = (e.clientX - r.left) + "px"; vi.style.top = (e.clientY - r.top) + "px"; vi.style.background = c;
      vi.classList.remove("on"); void vi.offsetWidth; vi.classList.add("on");
      const ro = document.querySelector(".vp-rond"), nm = document.querySelector("[data-vp-nom]"), ancien = ICI.c ? nomDe(ICI.c) : "";
      ro.style.background = c; ro.classList.add("plein");
      if (!nm.value || nm.value === ancien) nm.value = nomDe(c);   /* elle a écrit son propre nom : on ne l'écrase pas */
      ICI.c = c; ICI.x = +((e.clientX - r.left) / r.width).toFixed(3); ICI.y = +((e.clientY - r.top) / r.height).toFixed(3); return; }
    if (el.closest("[data-vp-ok]")) { e.stopPropagation(); const b = lit(), p = laPhoto(b); if (!p) return retour();
      const nom = (document.querySelector("[data-vp-nom]").value || "").trim().slice(0, 40), ref = (document.querySelector("[data-vp-ref]").value || "").trim().slice(0, 60);
      if (ICI.c || nom || ref) { p.vernis = { c: ICI.c, nom, ref }; if (ICI.c && ICI.x != null) { p.vernis.x = ICI.x; p.vernis.y = ICI.y; } } else delete p.vernis;
      if (!ecrit(b)) return; retour(); try { dit("Vernis enregistré ✓"); } catch (_) {} return; }
    if (el.closest("[data-vp-x]")) { e.stopPropagation(); const b = lit(), p = laPhoto(b); if (p) { delete p.vernis; ecrit(b); }
      retour(); try { dit("Vernis retiré"); } catch (_) {} return; }
    if (el.closest("[data-vp-retour]")) { e.stopPropagation(); retour(); }
  }, true);
})();
