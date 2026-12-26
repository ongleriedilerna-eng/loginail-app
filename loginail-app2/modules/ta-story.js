/* ===== 24/12 (D502, Marie : « une jolie image avec le truc en mode j'ai changé, je suis sur Loginail, j'ai mon site », puis « La A » ; « elles peuvent cliquer dessus et voir ce truc […]
   si elle modifie, il est modifié […] ça va booster celles qui n'ont pas encore activé leur site ») : TA STORY =====
   L'IMAGE (1080 × 1920) : SON site dans un téléphone, sur SON fond, ses charms autour, « Mon nouveau site est en ligne ». Fabriquée dans le téléphone (0 €), refaite seulement si son site a changé.
     Son site = l'image figée de « Choisir mon look » (choisir-look.js), dessinée dans la toile ; le fond = celui des stories « Mes dispos » (dispos.js, window.__storyFond).
   25/12 (Marie : « N'appuie pas, tu vas vouloir le même […] laisse tomber », « fais-le apparaître qu'à partir du moment où elle a déjà créé son site ») : PAS DE SITE = RIEN de tout ça, ni carte ni rond.
   1) « Mon site » : un rond « Ta story », dès que son site est créé (brouillon et en ligne : le sien). Jamais dans l'Accueil (Marie : « je ne veux pas ici le rond »).
   2) L'Accueil, site en brouillon : « N'appuie pas. » (Marie : « il faut que ce soit un peu putaclic, en mode elle veut trop cliquer »). La carte CACHE la story : le gros bouton s'enfonce,
      ses charms sautent, la story sort. Une seule fois ; ensuite la petite carte, avec le vrai bouton. Mêmes moments qu'avant (site-a-toi.js).
   3) L'Accueil, le jour où son site passe en ligne : la story en petit, « Ta story est prête. », « Poster ma story » (à la place de la carte bordeaux, premiere-ouverture.js).
   POSTER : seulement si le site est EN LIGNE ; « Avant de partager » (avant-partage.js) passe d'abord ; son lien est copié, puis le menu Partager du téléphone.
   « Réduire les animations » : fondus, le bouton ne tremble pas, rien ne saute. Chargé AVANT site-a-toi.js n'est pas nécessaire : les autres modules l'appellent au moment de dessiner. */
(function () {
  "use strict";
  if (typeof E === "undefined" || !E || typeof S === "undefined") return;
  const doux = matchMedia("(prefers-reduced-motion: reduce)"), VERSION = 1, W = 1080, H = 1920;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CL = () => window.__choisirLook, DF = () => window.__siteDefile, SF = () => window.__storyFond;
  const CROIX = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M2.5 2.5l11 11M13.5 2.5l-11 11"/></svg>';
  const attends = ms => new Promise(ok => setTimeout(ok, ms));

  /* ---------- où elle en est ---------- */
  const enCours = () => { try { return !S.site && window.__po && window.__po.cours ? window.__po.cours() : null; } catch (e) { return null; } };
  const cas = () => !S.site ? "sans" : S.site.en_ligne ? "ligne" : "brouillon";
  const lookDevant = () => { const c = enCours(), n = (c && c.devant) || window.__siteLook; return n && DF() && DF().looks().includes(n) ? n : "Miami"; };
  /* « déjà vue » : une fois pour l'exemple (pas de site), une fois pour la sienne (brouillon). Dans son compte + sur ce téléphone ; le salon d'essai ne garde rien. */
  const memoire = {}, cleVu = () => "loginail-ta-story-" + ((S.user && S.user.id) || "");
  const demo = () => !!window.SB_DEMO;
  const luVu = () => { let o = {}; if (!demo()) try { o = JSON.parse(localStorage.getItem(cleVu()) || "{}") || {}; } catch (e) {} return Object.assign({}, !demo() && S.user && S.user.user_metadata && S.user.user_metadata.ta_story, o, memoire[cleVu()]); };
  const vue = k => !!luVu()[k];
  const noteVue = k => { if (!vue(k)) note({ [k]: 1 }); };
  const note = plus => { const o = Object.assign(luVu(), plus); memoire[cleVu()] = o; if (demo() || !S.user) return;
    try { localStorage.setItem(cleVu(), JSON.stringify(o)); } catch (e) {} S.user.user_metadata = Object.assign({}, S.user.user_metadata, { ta_story: o });
    try { sb.auth.updateUser({ data: { ta_story: o } }).then(() => {}, () => {}); } catch (e) {} };

  /* 25/12 (Marie : « il faut le mettre, mais pas de suite ») : le jour où l'appli a vu son site créé pour la première fois ; « N'appuie pas. » compte à partir de là (notre-pub.js, secret()) */
  const debut = () => { const o = luVu(); if (o.j) return o.j; const d = new Date(), j = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); note({ j }); return j; };

  /* ==================== 1 · l'image ==================== */
  /* les places (en px de l'image) : les mêmes que la maquette validée */
  const TEL = { x: 265, y: 568, l: 550, h: 1190, r: 78, b: 13 }, CH = [[765, 960, 370, 8], [-24, 700, 350, -14], [8, 1370, 270, 12]];
  const charge = (src, cors) => new Promise((ok, ko) => { const i = new Image(); if (cors && /^https?:/.test(src) && !src.startsWith(location.origin)) i.crossOrigin = "anonymous"; i.onload = () => ok(i); i.onerror = () => ko(new Error("image " + String(src).slice(0, 90))); i.src = src; });
  const toile = (l, h) => { const c = document.createElement("canvas"); c.width = l; c.height = h; return c; };
  const enBlob = (c, q) => new Promise((ok, ko) => { try { c.toBlob(b => b ? ok(b) : ko(new Error("vide")), "image/jpeg", q || .92); } catch (e) { ko(e); } });
  const arrondi = (cx, x, y, l, h, r) => { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + l, y, x + l, y + h, r); cx.arcTo(x + l, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + l, y, r); cx.closePath(); };

  /* une adresse → son contenu (une « photo de page » n'a pas le droit d'aller chercher quoi que ce soit) */
  const donnee = async u => { const r = await fetch(u); if (!r.ok) throw new Error(r.status); const b = await r.blob(); return new Promise((ok, ko) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = ko; f.readAsDataURL(b); }); };
  const VIDE = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

  /* un nom changé après coup garde la taille de lettres de l'ancien : on mesure dans une vraie page cachée, et on le rétrécit pour qu'il tienne (sur 2 lignes s'il est très long) */
  async function ajusteNom(D, hp) { const H = [...D.querySelectorAll("[data-ajuste]")]; if (!H.length) return; H.forEach((x, i) => x.setAttribute("data-ts-n", i));
    const f = document.createElement("iframe"); f.setAttribute("aria-hidden", "true"); f.tabIndex = -1; f.setAttribute("sandbox", "allow-same-origin"); f.style.cssText = `position:fixed;left:-2000px;top:0;width:393px;height:${hp}px;border:0;visibility:hidden;pointer-events:none`;
    try { await Promise.race([new Promise(ok => { f.onload = ok; f.srcdoc = "<!doctype html>" + D.documentElement.outerHTML; document.body.appendChild(f); }), attends(4000)]); const d = f.contentDocument; await Promise.race([d.fonts.ready, attends(1500)]);
      H.forEach((x, i) => { const y = d.querySelector(`[data-ts-n="${i}"]`); if (!y || !y.offsetParent) return; const p = y.parentElement, cs = d.defaultView.getComputedStyle(p), max = p.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); if (max < 60) return;
        const r = d.createRange(); r.selectNodeContents(y); const large = () => r.getBoundingClientRect().width; let z = parseFloat(d.defaultView.getComputedStyle(y).fontSize); if (large() <= max + 1) return; const z0 = z;
        const met = z => y.style.setProperty("font-size", z + "px", "important"); while (large() > max && z > 22) met(--z);
        if (large() > max) { y.style.setProperty("white-space", "normal", "important"); y.style.setProperty("text-wrap", "balance", "important"); y.style.setProperty("line-height", "1.12", "important"); z = Math.min(z0, 34); met(z); while ((large() > max || y.scrollWidth > y.clientWidth + 1 || r.getClientRects().length > 2) && z > 14) met(--z); }
        x.setAttribute("style", y.getAttribute("style")); });
    } catch (e) { console.warn("nom", e); } finally { f.remove(); H.forEach(x => x.removeAttribute("data-ts-n")); } }

  /* son site (la page figée, sans programme) → une image de l × h. Rend aussi ses charms (du plus grand au plus petit). */
  async function photoDuSite(html, l, h, fondImg) {
    const D = new DOMParser().parseFromString(html, "text/html"), z = l / 393, hp = Math.ceil(h / z), base = D.baseURI, bs = D.querySelector("base"), de = u => { try { return new URL(u, bs ? bs.getAttribute("href") : base).href; } catch (e) { return ""; } };
    D.querySelectorAll("script,iframe,link,meta,base,title,source,video").forEach(x => x.remove());
    /* « Prochain créneau : demain 9h » serait faux dès le lendemain sur une story : on l'enlève */
    D.querySelectorAll("body *").forEach(x => { if (!x.children.length && /prochain cr[ée]neau/i.test(x.textContent)) x.remove(); });
    const charms = [], vus = new Set();
    D.querySelectorAll(".lgn-sticker:not(.lgn-etoile),.lgn-st:not(.lgn-eto)").forEach(x => { const i = x.tagName === "IMG" ? x : x.querySelector("img"), s = i && i.getAttribute("src"); if (!s || vus.has(s)) return; vus.add(s); charms.push([de(s), parseFloat(x.style.width) || parseFloat(i.style.width) || 0, charms.length]); });
    /* « la hauteur de l'écran » = celle du téléphone dessiné, pas celle de l'image */
    const mesure = t => t.replace(/(-?[\d.]+)(?:d|s|l)?vh\b/g, (m, n) => (n * hp / 100).toFixed(2) + "px").replace(/(-?[\d.]+)(?:d|s|l)?vw\b/g, (m, n) => (n * 3.93).toFixed(2) + "px").replace(/:root\b/g, "html");
    const css = [...D.querySelectorAll("style")], texte = (D.body.textContent || "") + "";
    css.forEach(s => { s.textContent = mesure(s.textContent.replace(/@import[^;]+;/g, "")); });
    D.querySelectorAll("[style]").forEach(x => x.setAttribute("style", mesure(x.getAttribute("style"))));
    /* les polices : seulement les lettres dont elle se sert (les « latin-ext » pèsent lourd et ne servent que pour quelques langues) */
    if (!/[\u0100-\u024F\u1E00-\u1EFF]/.test(texte)) css.forEach(s => { s.textContent = s.textContent.replace(/@font-face\s*\{[^}]*latin-ext[^}]*\}/g, ""); });
    const RX = /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)"']*))\s*\)/g, liste = new Map(), note = u => { if (u && !/^(data:|#|about:)/.test(u)) { const a = de(u); if (a) liste.set(a, ""); } };
    const partout = f => { css.forEach(s => { s.textContent = s.textContent.replace(RX, f); }); D.querySelectorAll("[style]").forEach(x => { const a = x.getAttribute("style"), b = a.replace(RX, f); if (a !== b) x.setAttribute("style", b); }); };
    partout((m, a, b, c) => { note(a || b || c); return m; }); D.querySelectorAll("img").forEach(i => { i.removeAttribute("srcset"); i.removeAttribute("sizes"); i.removeAttribute("loading"); note(i.getAttribute("src")); });
    /* pas encore de photo : « Votre photo apparaîtra ici » n'a rien à faire sur une story, le cadre montre le fond de son site */
    const sansPhoto = u => { if (!fondImg || !u || !/^data:image\/svg/.test(u)) return false; try { return /appara[iî]tra/i.test(decodeURIComponent(u)); } catch (e) { return false; } };
    let rates = 0; await Promise.all([...liste.keys()].map(async u => { try { liste.set(u, await donnee(u)); } catch (e) { rates++; } }));
    partout((m, a, b, c) => { const u = a || b || c; if (sansPhoto(u)) return `url("${fondImg}")`; if (!u || /^(data:|#|about:)/.test(u)) return m; return `url("${liste.get(de(u)) || VIDE}")`; });
    D.querySelectorAll("img").forEach(i => { const s = i.getAttribute("src"); if (sansPhoto(s)) i.setAttribute("src", fondImg); else if (s && !/^data:/.test(s)) i.setAttribute("src", liste.get(de(s)) || VIDE); });
    const st = D.createElement("style"); st.textContent = `html,body{margin:0!important;width:393px!important;height:${hp}px!important;min-height:0!important;overflow:hidden!important}html{display:block;position:relative}*{-webkit-text-size-adjust:none}`; D.head.appendChild(st);
    await ajusteNom(D, hp);
    const page = new XMLSerializer().serializeToString(D.documentElement);
    /* « zoom » et pas « transform » : agrandies par transform, Safari pose les ombres à côté de leur objet */
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${h}"><foreignObject x="0" y="0" width="${l}" height="${h}"><div xmlns="http://www.w3.org/1999/xhtml" style="position:relative;width:393px;height:${hp}px;overflow:hidden;zoom:${z.toFixed(5)}">${page}</div></foreignObject></svg>`;
    const im = await charge("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg)), c = toile(l, h), cx = c.getContext("2d", { willReadFrequently: true });
    /* Safari rend parfois la page avant ses photos : on redessine jusqu'à ce que deux dessins de suite soient pareils */
    let avant = "", pareil = 0; for (let i = 0; i < 14 && pareil < 2; i++) { cx.clearRect(0, 0, l, h); cx.drawImage(im, 0, 0, l, h); const p = toile(24, 48), px = p.getContext("2d", { willReadFrequently: true }); px.drawImage(c, 0, 0, 24, 48); const s = px.getImageData(0, 0, 24, 48).data.join(","); pareil = s === avant ? pareil + 1 : 0; avant = s; await attends(i < 3 ? 60 : 120); }
    return { c, rates, charms: charms.sort((a, b) => b[1] - a[1] || a[2] - b[2]).slice(0, 3).map(x => x[0]) };
  }

  /* ---------- les couleurs : lues sur le fond dessiné ---------- */
  const hsl = (r, g, b) => { r /= 255; g /= 255; b /= 255; const M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 2; let h = 0; if (d) { h = M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; } return [h, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l]; };
  const rgb = (h, s, l) => { const a = s * Math.min(l, 1 - l), f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); }; return [f(0), f(8), f(4)]; };
  const lum = c => { const [r, g, b] = c.map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const contraste = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const css = (c, a) => a == null ? `rgb(${c})` : `rgba(${c},${a})`;
  /* sur l'image : la couleur la plus présente parmi les couleurs franches ; un fond gris, blanc ou noir reste gris */
  function couleurs(c, ch) {
    const p = toile(36, 64), cx = p.getContext("2d", { willReadFrequently: true }); cx.drawImage(c, 0, 0, 36, 64); const d = cx.getImageData(0, 0, 36, 64).data, bacs = Array.from({ length: 24 }, () => [0, 0, 0]); let L = 0, n = 0, f = 0;
    for (let i = 0; i < d.length; i += 4) { const [h, s, l] = hsl(d[i], d[i + 1], d[i + 2]), k = s * (1 - Math.abs(2 * l - 1)); L += lum([d[i], d[i + 1], d[i + 2]]); n++; f += k; const b = bacs[Math.floor(h / 15) % 24]; b[0] += k; b[1] += k * h; b[2] += k * s; }
    /* ses charms comptent aussi : un fond orange à hibiscus roses devient rose, pas marron */
    let anime = 0; if (ch.length) { const q = toile(90, 30), qx = q.getContext("2d", { willReadFrequently: true }); ch.forEach((im, i) => { try { qx.drawImage(im, i * 30, 0, 30, 30); } catch (e) {} }); const e = qx.getImageData(0, 0, 90, 30).data, B = Array.from({ length: 24 }, () => [0, 0, 0]); let fc = 0;
      for (let i = 0; i < e.length; i += 4) if (e[i + 3] > 128) { const [h, s, l] = hsl(e[i], e[i + 1], e[i + 2]), k = s * (1 - Math.abs(2 * l - 1)); fc += k; const x = B[Math.floor(h / 15) % 24]; x[0] += k; x[1] += k * h; x[2] += k * s; }
      anime = fc / 2700; if (anime > .04 && (f / n > .06 || anime > .1)) bacs.forEach((x, i) => { const r = Math.max(f, n * .03) / fc * .8; x[0] += B[i][0] * r; x[1] += B[i][1] * r; x[2] += B[i][2] * r; }); }
    /* à présence proche, une couleur franche plutôt qu'un orange, un jaune ou un marron : foncés, ils font terne */
    const terne = i => i >= 1 && i <= 4 ? .45 : 1, b = bacs.reduce((a, x, i) => x[0] * terne(i) > a[0] * terne(bacs.indexOf(a)) ? x : a), t = b[0] ? b[1] / b[0] : 215, vraie = f / n > .06 || anime > .1, sombre = L / n < .17;
    const clair = vraie ? rgb(t, .7, .93) : [238, 239, 243], nuit = vraie ? rgb(t, .5, .13) : [24, 26, 31]; let l = t > 38 && t < 85 ? .13 : .3, fonce = vraie ? rgb(t, .68, l) : [28, 30, 36]; while (contraste(fonce, clair) < 7 && l > .08) { l -= .02; fonce = rgb(t, .68, l); }
    return { sombre, clair, fonce, nuit, vif: vraie ? t > 38 && t < 70 ? rgb(46, .96, .53) : rgb(t, .86, t >= 70 && t < 190 ? .42 : .56) : [141, 151, 168] };
  }

  /* o = { fond(cx), site(l, h) → { c, charms }, charms?, resa } → les images et les couleurs */
  async function compose(o) {
    const c = toile(W, H), cx = c.getContext("2d", { willReadFrequently: true }); await o.fond(cx);
    const dl = TEL.l - 2 * TEL.b, dh = TEL.h - 2 * TEL.b, petitF = toile(405, 720), si = (petitF.getContext("2d").drawImage(c, 0, 0, 405, 720), await o.site(dl, dh, petitF.toDataURL("image/jpeg", .85))), ch = await Promise.all((o.charms || si.charms || []).slice(0, 3).map(u => charge(u, true).catch(() => null))), T = couleurs(c, ch.filter(Boolean));
    try { await Promise.all([document.fonts.load("700 106px LoginailTitre"), document.fonts.load("500 56px Jost")]); } catch (e) {}
    const petit = toile(150, 267); petit.getContext("2d").drawImage(c, 0, 0, 150, 267); const fondP = petit.toDataURL("image/jpeg", .82);
    /* le voile du haut : la phrase se lit sur tous les fonds (clair : texte foncé ; sombre : texte blanc) */
    const vo = T.sombre ? T.nuit : T.clair, tx = T.sombre ? [255, 255, 255] : T.fonce, g = cx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, css(vo, .92)); g.addColorStop(.62, css(vo, .9)); g.addColorStop(1, css(vo, 0)); cx.fillStyle = g; cx.fillRect(0, 0, W, 760);
    cx.textAlign = "center"; cx.fillStyle = css(tx); if ("letterSpacing" in cx) cx.letterSpacing = "-2px"; for (let z = 106; z > 60; z -= 2) { cx.font = `700 ${z}px LoginailTitre, Jost, sans-serif`; if (cx.measureText("Mon nouveau site").width <= 900) break; } cx.fillText("Mon nouveau site", W / 2, 312); cx.fillText("est en ligne", W / 2, 422);
    if ("letterSpacing" in cx) cx.letterSpacing = "0px"; cx.font = "500 56px Jost, sans-serif"; cx.fillText(o.resa ? "Vous pouvez réserver, lien en bio" : "Lien en bio", W / 2, 512);
    /* le téléphone, avec son site dedans */
    cx.save(); cx.shadowColor = "rgba(10,20,40,.42)"; cx.shadowBlur = 70; cx.shadowOffsetY = 34; cx.fillStyle = "#B9C1CC"; arrondi(cx, TEL.x - 4, TEL.y - 4, TEL.l + 8, TEL.h + 8, TEL.r + 4); cx.fill(); cx.restore();
    cx.fillStyle = "#15171C"; arrondi(cx, TEL.x, TEL.y, TEL.l, TEL.h, TEL.r); cx.fill();
    cx.save(); arrondi(cx, TEL.x + TEL.b, TEL.y + TEL.b, dl, dh, TEL.r - TEL.b); cx.clip(); cx.fillStyle = "#fff"; cx.fillRect(TEL.x, TEL.y, TEL.l, TEL.h); cx.drawImage(si.c, TEL.x + TEL.b, TEL.y + TEL.b, dl, dh); cx.restore();
    cx.font = "500 35px Jost, sans-serif"; { const t = "Fait avec Loginail", l = cx.measureText(t).width + 52; cx.fillStyle = css(vo, .92); arrondi(cx, W / 2 - l / 2, 1803, l, 62, 31); cx.fill(); cx.fillStyle = css(tx); cx.fillText(t, W / 2, 1846); }
    /* le rond : la photo de son site (le haut de l'écran du téléphone) */
    const r = toile(168, 168); { const l = Math.min(420, dl); r.getContext("2d").drawImage(si.c, (dl - l) / 2, 90, l, l, 0, 0, 168, 168); }
    const nue = await enBlob(c);   /* sans les charms : à l'écran, ils se posent un par un */
    const places = []; ch.forEach((im, i) => { if (!im) return; const [x, y, t, a] = CH[i], k = t / Math.max(im.naturalWidth, im.naturalHeight), l = im.naturalWidth * k, h = im.naturalHeight * k; places.push([im.src, x + t / 2, y + t / 2, t, a]);
      cx.save(); cx.translate(x + t / 2, y + t / 2); cx.rotate(a * Math.PI / 180); cx.shadowColor = "rgba(10,20,40,.34)"; cx.shadowBlur = 26; cx.shadowOffsetY = 14; cx.drawImage(im, -l / 2, -h / 2, l, h); cx.restore(); });
    return { blob: places.length ? await enBlob(c) : nue, nue, fondP, rond: r.toDataURL("image/jpeg", .86), charms: places, sombre: T.sombre, clair: css(T.clair), fonce: css(T.fonce), nuit: css(T.nuit), vif: css(T.vif) };
  }

  /* ---------- la sienne : gardée dans le téléphone, refaite seulement si son site a changé ---------- */
  const hache = s => { let a = 5381, b = 52711; for (let i = 0; i < s.length; i++) { const k = s.charCodeAt(i); a = (a * 33) ^ k; b = (b * 31) ^ k; } return (a >>> 0).toString(36) + (b >>> 0).toString(36); };
  const qui = () => (S.user && S.user.id) || "essai";
  const base = new Promise(ok => { try { const r = indexedDB.open("loginail-story", 1); r.onupgradeneeded = () => r.result.createObjectStore("s"); r.onsuccess = () => ok(r.result); r.onerror = r.onblocked = () => ok(null); } catch (e) { ok(null); } });
  const range = async (k, v) => { const b = await base; if (b) try { b.transaction("s", "readwrite").objectStore("s").put(v, k); } catch (e) {} };
  const litBase = async k => { const b = await base; if (!b) return null; return new Promise(ok => { try { const q = b.transaction("s").objectStore("s").get(k); q.onsuccess = () => ok(q.result || null); q.onerror = () => ok(null); } catch (e) { ok(null); } }); };
  let MIENNE = null, encours = null, quiLu = "", rate = 0, essais = 0, verifie = 0;   /* MIENNE = { qui, cle, + ce que compose() rend } */
  const resa = () => { try { return !(window.__resaCoupeeChoix && window.__resaCoupeeChoix()); } catch (e) { return true; } };
  const cleMienne = html => html ? VERSION + "|" + (resa() ? 1 : 0) + "|" + hache(html.replace(/prochain cr[ée]neau[^<]*/gi, "")) : "";
  const signale = () => { try { majRonds(); majCartes(); } catch (e) { console.error(e); } };
  const mienne = () => MIENNE && MIENNE.qui === qui() ? MIENNE : null;
  async function fabriqueMienne(html, cle) {
    const q = qui(), SX = SF(); if (!SX) throw new Error("fond"); const s = await SX.pret(); let v = null;
    v = await compose({ resa: resa(), fond: cx => SX.fond(cx, s), site: (l, h, f) => photoDuSite(html, l, h, f).then(x => { if (x.rates > 2) rate = Date.now(); return x; }) });
    if (q !== qui()) return null; v.qui = q; v.cle = cle; MIENNE = v; if (!rate) range(q, v); return v;
  }
  /* appelée dès qu'un rond ou une carte en a besoin ; une seule fabrication à la fois */
  function veutMienne() {
    if (!S.site) return Promise.resolve(null); const q = qui();
    if (quiLu !== q) { quiLu = q; MIENNE = null; return (encours = litBase(q).then(v => { if (v && v.qui === qui() && String(v.cle).split("|")[0] === String(VERSION)) { MIENNE = v; signale(); } encours = null; return veutMienne(); })); }
    if (encours) return encours;
    const html = CL() ? CL().image("sur") : "", cle = cleMienne(html), m = mienne();
    if (!html) { if (CL()) CL().planifie(); if (essais++ < 30) setTimeout(bientot, 800); return Promise.resolve(m); }   /* l'image de son site n'est pas encore faite : on repasse */
    essais = 0;
    /* son site a changé depuis cette image : on la redemande (la story suit dès qu'elle arrive) */
    if (Date.now() - verifie > 1500) { verifie = Date.now(); try { if (CL().besoins().includes("sur")) { CL().planifie(); setTimeout(bientot, 2500); } } catch (e) {} }
    if (m && m.cle === cle && !(rate && Date.now() - rate > 20000)) return Promise.resolve(m);
    rate = 0; return (encours = attends(60).then(() => fabriqueMienne(html, cle)).catch(e => { console.warn("ta story", e); return mienne(); }).then(v => { encours = null; signale(); return v; }));
  }

  /* ---------- l'exemple (pas encore de site) : le look de devant ; jamais postée. 25/12 : plus montré nulle part (Marie) ---------- */
  const EX = new Map();
  function exemple(n) {
    if (EX.has(n)) return EX.get(n);
    const P = (async () => { const SX = SF(), D = DF(), T = await (window.__lookTable ? window.__lookTable().then(() => window.__lookTable.T || {}).catch(() => ({})) : {}), nomFond = T[n] && T[n].fond;
      return compose({ resa: true, charms: D.charms(n).map(c => `loginail-app2/looks-grand/charms/${c}.webp`),
        fond: async cx => { let ok = false; if (SX && nomFond) try { const s = await SX.pret(nomFond); if (s.fond) { await SX.fond(cx, s); ok = true; } } catch (e) {}
          if (!ok) { const im = await charge(D.img(n, true)), k = Math.max(W / im.naturalWidth, H / im.naturalHeight); cx.drawImage(im, (W - im.naturalWidth * k) / 2, (H - im.naturalHeight * k) / 2, im.naturalWidth * k, im.naturalHeight * k); } },
        site: async (l, h) => { const im = await charge(imgLook(n)), c = toile(l, h), k = Math.max(l / im.naturalWidth, h / im.naturalHeight); c.getContext("2d").drawImage(im, (l - im.naturalWidth * k) / 2, 0, im.naturalWidth * k, im.naturalHeight * k); return { c, charms: [] }; } }); })();
    EX.set(n, P); P.then(v => { v.n = n; EX.get(n) === P && (P.v = v); signale(); }, e => { console.warn("exemple", e); EX.delete(n); });
    if (EX.size > 4) EX.delete(EX.keys().next().value); return P; }
  const imgLook = n => { const d = DF(); return d.grand ? d.grand(n) : d.img(n); };
  /* celle qu'on montre maintenant : prête (tout de suite) ou promise */
  const prete = () => cas() === "sans" ? (EX.get(lookDevant()) || {}).v || null : mienne();
  /* est-ce bien son site d'aujourd'hui ? (elle vient de changer son nom, son look… : l'image met 2 à 4 s à se refaire) */
  const fraiche = () => { if (cas() === "sans") return !!prete(); const m = mienne(); if (!m) return false; try { return !(CL().perime ? CL().perime() : CL().besoins().includes("sur")) && m.cle === cleMienne(CL().image("sur")); } catch (e) { return true; } };
  const demande = async () => { if (cas() === "sans") return exemple(lookDevant()); const fin = Date.now() + 8500; let v; essais = 0; verifie = 0; try { if (!fraiche() && CL().perime && CL().perime()) CL().presse(); } catch (e) {} while ((!(v = await veutMienne()) || !fraiche()) && Date.now() < fin) await attends(300); return v; };   /* pas d'internet : au bout de 8 s, la dernière qu'on a */

  /* ==================== 2 · la story en grand ==================== */
  const TEXTE = { sans: ["La tienne aura ton nom, ta photo et ton look.", "Créer mon site", "Gratuit. Il reste en brouillon tant que tu veux."],
    brouillon: ["Elle est prête. Il manque juste ton site en ligne.", "Mettre mon site en ligne", ""], ligne: ["Ton site est en ligne. À toi de le dire.", "Poster ma story", "Ton lien se copie tout seul, pour l’autocollant « Lien »."] };
  const prix = () => { try { return window.LP_PRO && LP_PRO.est() ? "Il devient visible tout de suite." : (LP_PRO.essai() ? `7 jours gratuits, puis ${LP_PRO.prix()} par mois. ` : `${LP_PRO.prix()} par mois. `) + "Sans engagement."; } catch (e) { return ""; } };
  let OUV = null;   /* { o, v, urls, retour } */
  const echelle = () => E.offsetWidth ? E.getBoundingClientRect().width / E.offsetWidth : 1;
  const milieu = el => { const r = el.getBoundingClientRect(), R = E.getBoundingClientRect(), k = echelle(); return [(r.left + r.width / 2 - R.left) / k, (r.top + r.height / 2 - R.top) / k]; };
  const charmsDe = v => v.charms.map(([u, cx, cy, l, a], i) => `<img class="ts-ch" src="${esc(u)}" alt="" draggable="false" style="left:${(cx / 10.8).toFixed(2)}%;top:${(cy / 19.2).toFixed(2)}%;width:${(l / 10.8).toFixed(2)}%;rotate:${a}deg;--i:${i}">`).join("");
  function ouvreStory(v, x, y) {
    if (OUV || !v) return; const c = cas(), t = TEXTE[c].slice(); if (c === "sans" && enCours()) t[1] = "Finir mon site"; if (c === "brouillon") t[2] = prix();
    const url = URL.createObjectURL(v.nue), o = document.createElement("div"); o.className = "ts-ouv"; o.setAttribute("role", "dialog"); o.setAttribute("aria-modal", "true"); o.setAttribute("aria-label", "Ta story");
    o.style.setProperty("--ts-nuit", v.sombre ? v.nuit : v.fonce);
    o.innerHTML = `<div class="ts-noir" data-ts="ferme"></div><div class="ts-carte"><img src="${url}" alt="Ta story : ton site dans un téléphone, « Mon nouveau site est en ligne »" draggable="false">${charmsDe(v)}</div>
      <button type="button" class="ts-x" data-ts="ferme" aria-label="Fermer">${CROIX}</button><div class="ts-bas"><p>${esc(t[0])}</p><button type="button" class="ts-go" data-ts="${c === "ligne" ? "poste" : "va"}">${esc(t[1])}</button><small>${esc(t[2])}</small></div>`;
    E.appendChild(o); const carte = o.querySelector(".ts-carte"), bas = o.querySelector(".ts-bas"), cs = getComputedStyle(o), haut = parseFloat(cs.paddingTop) || 50, sous = parseFloat(cs.paddingBottom) || 14;
    /* la plus grande story qui laisse voir la phrase et le bouton */
    const h = Math.min((E.offsetWidth - 40) * 16 / 9, E.offsetHeight - haut - sous - bas.offsetHeight - 12), l = h * 9 / 16, gauche = (E.offsetWidth - l) / 2, vide = Math.max(0, E.offsetHeight - haut - sous - bas.offsetHeight - 12 - h) / 2;
    carte.style.cssText = `left:${gauche.toFixed(1)}px;top:${(haut + vide).toFixed(1)}px;width:${l.toFixed(1)}px;height:${h.toFixed(1)}px`; o.querySelector(".ts-x").style.cssText = `right:${(gauche >= 48 ? Math.max(4, gauche - 46) : gauche + 8).toFixed(1)}px;top:${(haut + vide + 8).toFixed(1)}px`; bas.style.top = (haut + vide + h + 12).toFixed(1) + "px";
    OUV = { o, url, v, carte, foyer: document.activeElement, origine(x, y) { carte.style.setProperty("--ox", (x - gauche).toFixed(1) + "px"); carte.style.setProperty("--oy", (y - haut - vide).toFixed(1) + "px"); } }; OUV.origine(x, y);
    o.offsetWidth; requestAnimationFrame(() => { o.classList.add("la"); }); setTimeout(() => { try { o.querySelector(".ts-go").focus({ preventScroll: true }); } catch (e) {} }, 520); glisseBas(o, carte);
    noteVue(c === "sans" ? "s" : "b"); }
  /* 26/12 : la story est ouverte tout de suite avec la dernière image ; si son site a changé depuis, la nouvelle prend sa place dès qu'elle est prête, sans rien refermer */
  const ouvre = (v, x, y) => { ouvreStory(v, x, y); if (OUV && cas() !== "sans" && !fraiche()) demande().then(metAJour).catch(() => {}); };
  function metAJour(v) { if (!v || !OUV || OUV.v === v) return; const O = OUV, im = O.carte.querySelector(":scope>img:not(.ts-ch)"), url = URL.createObjectURL(v.nue), n = new Image(); n.src = url;
    const met = () => { if (OUV !== O) return URL.revokeObjectURL(url); const vieux = O.url; O.v = v; O.url = url; im.src = url; O.o.style.setProperty("--ts-nuit", v.sombre ? v.nuit : v.fonce);
      O.carte.querySelectorAll(".ts-ch").forEach(c => c.remove()); O.carte.insertAdjacentHTML("beforeend", charmsDe(v)); setTimeout(() => URL.revokeObjectURL(vieux), 1000); };
    (n.decode ? n.decode() : Promise.resolve()).then(met, met); }
  function fermeStory(apres) { if (!OUV) return apres && apres(); const { o, url, foyer } = OUV; OUV = null; const carte = o.querySelector(".ts-carte"); carte.style.transition = ""; carte.style.transform = ""; o.classList.add("ferme"); o.classList.remove("la");
    setTimeout(() => { o.remove(); URL.revokeObjectURL(url); try { if (foyer && foyer.isConnected) foyer.focus({ preventScroll: true }); } catch (e) {} if (apres) apres(); }, doux.matches ? 180 : 340); }
  /* tirer la story vers le bas la referme (elle suit le doigt ; elle revient si on lâche trop tôt) */
  function glisseBas(o, carte) { let id = null, y0 = 0, dy = 0, H2 = [], k = 1;
    carte.addEventListener("pointerdown", e => { if (id !== null) return; id = e.pointerId; y0 = e.clientY; dy = 0; k = echelle(); H2 = [[e.timeStamp, y0]]; });
    carte.addEventListener("pointermove", e => { if (e.pointerId !== id) return; const d = (e.clientY - y0) / k; if (!dy && Math.abs(d) < 8) return; if (!dy) { try { carte.setPointerCapture(id); } catch (x) {} carte.style.transition = "none"; } dy = d || .1; H2.push([e.timeStamp, e.clientY]); if (H2.length > 5) H2.shift();
      const t = dy > 0 ? dy : dy * .25; carte.style.transform = `translateY(${t.toFixed(1)}px) scale(${(1 - Math.max(0, t) / 1800).toFixed(4)})`; });
    const fin = e => { if (e.pointerId !== id) return; id = null; if (!dy) return; const a = H2[0], b = H2[H2.length - 1], v = b[0] > a[0] ? (b[1] - a[1]) / k / (b[0] - a[0]) * 1000 : 0; carte.offsetWidth;
      if (e.type === "pointerup" && dy + v * .15 > 120) return fermeStory(); carte.style.transition = ""; carte.style.transform = ""; };
    carte.addEventListener("pointerup", fin); carte.addEventListener("pointercancel", fin); }
  addEventListener("keydown", e => { if (e.key === "Escape" && OUV) { e.stopPropagation(); fermeStory(); } }, true);

  /* ---------- ce que fait le bouton ---------- */
  const touche = attr => { const b = document.createElement("button"); b.hidden = true; b.setAttribute(attr[0], attr[1]); (E.querySelector(".vue.on") || E).appendChild(b); try { b.click(); } finally { b.remove(); } };
  const creer = () => { if (!enCours()) window.__siteLook = lookDevant(); touche(["data-po", "site-creer"]); };
  const enLigne = () => { if (window.__siteMoi && window.__siteMoi.lance) window.__siteMoi.lance(); };
  /* 26/12 (Marie : « ça s'enregistre pas dans mon téléphone ») : dans l'appli iPhone, l'image va directement dans ses photos, comme « Partager mes dispos » (dispos.js).
     Avant : le menu Partager, que l'iPhone refuse après une attente, et rien ne s'enregistrait. */
  const MEDIA = () => { try { return Capacitor.isNativePlatform() && Capacitor.Plugins.Media && Capacitor.Plugins.Media.savePhoto ? Capacitor.Plugins.Media : null; } catch (e) { return null; } };
  const enDonnees = b => new Promise((ok, ko) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = ko; f.readAsDataURL(b); });
  async function poste(voulue) { const v = voulue || mienne(); if (!v || cas() !== "ligne") return; const SX = SF(), lien = SX && SX.copie ? SX.copie() : Promise.resolve(false), f = new File([v.blob], "mon-site-est-en-ligne.jpg", { type: "image/jpeg" }), M = MEDIA();
    const fini = async () => { const ok = await lien; dit(M ? (ok ? "Dans tes photos ✓ Ton lien est copié" : "Image enregistrée dans tes photos ✓") : ok ? "Ton lien est copié ✓" : "Story prête ✓"); if (S.poFete) { S.poFete = ""; if (OUV) fermeStory(rendu); else rendu(); } else if (OUV) fermeStory(); };
    if (M) { try { await M.savePhoto({ path: await enDonnees(v.blob), fileName: "ta-story" }); return fini(); } catch (e) { if (/denied|refus|permission|authori/i.test(String((e && e.message) || e || ""))) return dit("Autorise Loginail dans Réglages › Loginail › Photos"); } }
    try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return fini(); } } catch (e) { if (e && e.name === "AbortError") return; }
    await partageFichier(v.blob, f.name, "Image enregistrée ✓"); }

  /* ==================== 3 · le rond « Ta story » dans « Mon site » ==================== */
  /* posé dans la page dès qu'elle s'affiche ; l'appli la redessine souvent, il revient au même endroit avant qu'on ne voie rien */
  const ROND = '<button type="button" class="ts-rond" data-ts="rond" aria-label="Voir ta story"><i><b></b></i>Ta story</button>';
  const ouRond = v => v.querySelector(":scope>.sv .sv-bas") || v.querySelector(".po.sf .po-bas") || (cas() === "ligne" ? v.querySelector(".v-apercu") : null);
  function majRonds() { const v = E.querySelector('.vue.on[data-p="si"]'); if (!v || !DF()) return; let r = v.querySelector(".ts-rond"); if (!S.site) { if (r) r.remove(); return; } if (!SF()) return; const ou = ouRond(v); if (!ou) return;
    if (!r || r.parentNode !== ou) { if (r) r.remove(); ou.insertAdjacentHTML("beforeend", ROND); r = ou.lastElementChild; r.classList.add("ts-" + cas(), "sv-attend-sur"); }   /* sv-attend-sur : choisir-look.js ne fabrique l'image de son site que si l'écran l'attend */
    if (cas() === "ligne") { const n = ou.querySelector(".v-nomsite"); if (n) { const g = document.createRange(); g.selectNodeContents(n); const l = g.getClientRects()[0], long = l && l.right > r.getBoundingClientRect().left - 6;   /* un nom long arrive sous le rond : il monte, « Ta story » ne touche plus le nom */ const t = Math.round((n.getBoundingClientRect().top - ou.getBoundingClientRect().top) / echelle() - (long ? 84 : 60)) + "px"; if (r.style.top !== t) r.style.top = t; } }   /* en bas à droite de sa photo, juste au-dessus de son nom */
    const p = prete(), im = p ? p.rond : ""; r.classList.toggle("ts-prete", !!im);
    if (im && r._im !== im) { const neuf = !!r._im; r._im = im; r.querySelector("b").style.backgroundImage = `url(${im})`; if (neuf && !doux.matches) r.animate([{ transform: "scale(1)" }, { transform: "scale(1.16)", offset: .4 }, { transform: "scale(1)" }], { duration: 520, easing: "cubic-bezier(.3,1.3,.5,1)" }); }
    bientot(); }
  /* la fabrication attend que l'écran soit posé (et que la rangée des looks soit arrêtée) */
  let minut = 0; const bientot = () => { clearTimeout(minut); minut = setTimeout(() => { if (!document.hidden && S.site) veutMienne(); }, 250); };

  /* ==================== 4 · les cartes de l'Accueil ==================== */
  const PEUR = { b: "Tu vas vouloir le poster." };
  const peinte = v => v ? ` style="--ts-clair:${v.clair};--ts-fonce:${v.fonce};--ts-nuit:${v.nuit};--ts-vif:${v.vif}"` : "";
  /* « N'appuie pas. » (croix = l'attribut du bouton qui range la carte, propre à chaque endroit) */
  const secret = (k, croix, plus) => `<section class="ts-c ts-secret${plus || ""}" data-ts-k="${k}" data-cle="ts|${k}|${esc(qui())}" aria-label="N’appuie pas"><div class="ts-f" aria-hidden="true"></div><div class="ts-ch3" aria-hidden="true"></div>
      <b class="ts-t">N’appuie pas.</b><button type="button" class="ts-dome" data-ts="dome" aria-label="N’appuie pas. ${PEUR[k]}"><i></i><b></b></button><p>${PEUR[k]}</p><button type="button" class="ts-cx" ${croix} aria-label="Cacher">${CROIX}</button></section>`;
  /* la petite carte, avec le vrai bouton */
  const petite = (k, titre, sous, bouton, croix, plus) => `<section class="ts-c ts-petite${plus || ""}" data-ts-k="${k}" data-cle="tp|${k}|${esc(qui())}|${esc(bouton)}" aria-label="Ta story"><div class="ts-f" aria-hidden="true"></div><button type="button" class="ts-mini" data-ts="mini" aria-label="Voir ta story"></button>
      <div class="ts-d"><b class="ts-t">${titre}</b>${sous ? `<p>${sous}</p>` : ""}<button type="button" class="ts-b" data-ts="${k === "l" ? "poste" : "va"}">${bouton}</button></div><button type="button" class="ts-cx" ${croix} aria-label="Cacher">${CROIX}</button></section>`;
  const carte = { /* site-a-toi.js : en brouillon seulement */
    /* 25/12 (Marie : « pas de suite […] plus tard ») : « N'appuie pas. » seulement le vendredi choisi par notre-pub.js ; avant, "" = la carte simple « Tes clientes ne le voient pas encore. » (site-a-toi.js) */
    brouillon: () => vue("b") ? petite("b", "Ta story<br>est prête", "Il manque juste ton site en ligne.", "Mettre mon site en ligne", 'data-sv="acc-x"', " sv-acc sv-attend-sur") : !(window.__notrePub && window.__notrePub.secret()) ? "" : secret("b", 'data-sv="acc-x"', " sv-acc sv-attend-sur"),
    /* premiere-ouverture.js : son site vient de passer en ligne. Une seule annonce (Marie, 24/12 : « il y a 2 trucs, ça fait trop ») : plus de « Ta story est prête. » dessous */
    ligne: () => petite("l", "Ton site<br>est en ligne", "", "Poster ma story", 'data-po="fete-x"', " sv-attend-sur") };
  function majCartes() { E.querySelectorAll(".vue.on .ts-c").forEach(c => { const v = prete(); if (!v) return bientot(); if (c._v === v) return; const neuf = !c._v; c._v = v;
      ["clair", "fonce", "nuit", "vif"].forEach(k => c.style.setProperty("--ts-" + k, v[k])); c.classList.toggle("ts-s", v.sombre); c.querySelector(".ts-f").style.backgroundImage = `url(${v.fondP})`;
      const z = c.querySelector(".ts-ch3"); if (z) z.innerHTML = v.charms.map(([u], i) => `<img src="${esc(u)}" alt="" draggable="false" class="ts-k${i}">`).join("");
      const m = c.querySelector(".ts-mini"); if (m) { if (m._u) URL.revokeObjectURL(m._u); m._u = URL.createObjectURL(v.blob); m.innerHTML = `<img src="${m._u}" alt="" draggable="false">`; }
      requestAnimationFrame(() => c.classList.add("ts-prete")); if (neuf) bientot(); }); }

  /* le gros bouton : il s'enfonce sous le doigt ; au lâcher, les charms sautent et la story sort */
  let parti = false;
  async function surprise(d) { if (parti || OUV) return; parti = true; d.classList.add("ts-la"); const c = d.closest(".ts-c"), [x, y] = milieu(d);
    let v = fraiche() ? prete() : null; if (!v) { c.classList.add("ts-attend"); v = await Promise.race([Promise.resolve(demande()).catch(() => null), attends(9000)]); c.classList.remove("ts-attend"); }
    d.classList.remove("ts-la"); parti = false; if (!c.isConnected) return; if (!v) return dit("Réessaie dans un instant");
    if (!doux.matches && v.charms.length) pluie(v, x, y); setTimeout(() => { ouvreStory(v, x, y); /* dessous, la carte devient la petite, sans qu'on la voie changer */ setTimeout(() => { rendu(); requestAnimationFrame(() => { const m = E.querySelector(".vue.on .ts-mini"); if (m && OUV) OUV.origine(...milieu(m)); }); }, 640); }, doux.matches ? 0 : 130); }
  function pluie(v, x, y) { const p = document.createElement("div"); p.className = "ts-pluie"; E.appendChild(p); const N = 16, H1 = E.offsetHeight;
    for (let i = 0; i < N; i++) { const m = new Image(); m.src = v.charms[i % v.charms.length][0]; m.alt = ""; m.style.left = x + "px"; m.style.top = y + "px"; p.appendChild(m); const a = -Math.PI / 2 + (i / (N - 1) - .5) * 3.5, f = 150 + (i * 67 % 130), dx = Math.cos(a) * f * 1.15, dy = Math.sin(a) * f - 70, ro = (i % 2 ? 1 : -1) * (60 + i * 13 % 120), g = .5 + (i * 37 % 55) / 100;
      m.animate([{ transform: "scale(.2)", easing: "cubic-bezier(.12,.7,.4,1)" }, { transform: `translate(${dx}px,${dy}px) rotate(${ro * .6}deg) scale(${g})`, offset: .42, easing: "cubic-bezier(.5,0,.9,.6)" }, { transform: `translate(${dx * 1.35}px,${dy + H1}px) rotate(${ro * 1.6}deg) scale(${g})` }], { duration: 1250 + i * 22, fill: "both" }); }
    setTimeout(() => p.remove(), 1700); }

  /* ---------- les touchers ---------- */
  const bas = e => { const b = e.target.closest && e.target.closest(".ts-dome,.ts-rond"); if (b) b.classList.add("ts-doigt"); }, leve = () => E.querySelectorAll(".ts-doigt").forEach(x => x.classList.remove("ts-doigt"));
  E.addEventListener("pointerdown", bas); ["pointerup", "pointercancel"].forEach(k => addEventListener(k, leve)); E.addEventListener("scroll", leve, true);
  E.addEventListener("click", async e => { const b = e.target.closest && e.target.closest("[data-ts]"); if (!b) return; e.stopPropagation(); const k = b.dataset.ts;
    if (k === "ferme") return fermeStory(); if (k === "dome") return surprise(b);
    /* jamais l'ancien site sur Instagram : pas encore à jour, on attend la nouvelle et on la lui montre ; elle la poste d'un toucher */
    if (k === "poste") { if (fraiche()) return poste(); if (b._att) return; b._att = 1; const t = b.textContent, [x, y] = milieu(b); b.textContent = "Un instant"; const v = await demande().catch(() => null); b._att = 0; b.textContent = t; if (!v) return dit("Réessaie dans un instant"); if (MEDIA()) return poste(v); return OUV ? fermeStory(() => ouvreStory(v, x, y)) : ouvreStory(v, x, y); }
    if (k === "va") { const c = cas(), f = c === "sans" ? creer : enLigne; return OUV ? fermeStory(f) : f(); }
    if (k === "rond" || k === "mini") { if (OUV || b._att) return; let v = prete(); if (!v) { b._att = 1; b.classList.add("ts-attend"); v = await Promise.race([Promise.resolve(demande()).catch(() => null), attends(9000)]); b._att = 0; b.classList.remove("ts-attend"); if (!b.isConnected) return; if (!v) return dit("Réessaie dans un instant"); }
      ouvre(v, ...milieu(k === "rond" ? b.querySelector("i") : b)); } });

  let vuOnglet = ""; const maj = () => { if (OUV && !OUV.o.isConnected) OUV = null; majRonds(); majCartes(); };
  new MutationObserver(l => { if (l.every(m => m.target.closest && m.target.closest(".ts-c,.ts-rond,.ts-ouv,.ts-pluie"))) return; try { maj(); } catch (e) { console.error(e); } }).observe(E, { childList: true, subtree: true });
  document.addEventListener("lgn-look-image", bientot);
  window.__taStory = { carte, vue, debut, prete, fraiche, demande, compose, photoDuSite, exemple, mienne, oublie: () => { delete memoire[cleVu()]; try { localStorage.removeItem(cleVu()); } catch (e) {} } };

  /* ==================== les styles ==================== */
  const st = document.createElement("style");
  st.textContent = `
#E .ts-rond{all:unset;box-sizing:border-box;position:absolute;z-index:6;width:64px;text-align:center;font:500 13px/17px Jost,sans-serif;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s ease-out;touch-action:manipulation}
#E .ts-rond:is(.ts-sans,.ts-brouillon){right:14px;bottom:calc(100% - 6px)}#E .ts-rond.ts-ligne{right:16px}
#E .sf-sombre .ts-rond{color:#fff}
#E .ts-rond.ts-doigt{transform:scale(.93)}
#E .ts-rond:focus-visible i{outline:2px solid #2F4C7A;outline-offset:2px}
#E .ts-rond i{position:relative;display:block;width:56px;height:56px;margin:0 auto 3px;border-radius:50%;isolation:isolate}
#E .ts-rond i::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:50%;background:conic-gradient(from 210deg,#8EC8F6,#2F4C7A,#B9DCF9,#7AA7D3,#2F4C7A,#8EC8F6);box-shadow:0 6px 14px -4px rgba(20,24,50,.45)}
#E .ts-rond b{position:absolute;inset:3px;box-sizing:border-box;border-radius:50%;border:2.5px solid #fff;background:#E6F1FB center/cover}#E .ts-rond.ts-sans b{background-size:165%;background-position:50% 21%}
#E .ts-rond.ts-attend i::before{animation:tsTourne 1s linear infinite}
@keyframes tsTourne{to{transform:rotate(360deg)}}
#E .ts-ouv{position:absolute;inset:0;z-index:75;box-sizing:border-box;padding:max(26px,calc(env(safe-area-inset-top,0px) + 8px)) 0 max(14px,calc(env(safe-area-inset-bottom,0px) + 6px));color:#fff;font-family:Jost,sans-serif;touch-action:none;-webkit-user-select:none;user-select:none}
#E .ts-ouv.ferme{pointer-events:none}
#E .ts-noir{position:absolute;inset:0;background:var(--ts-nuit,#1C2B4B);opacity:0;transition:opacity .3s ease}
#E .ts-ouv.la .ts-noir{opacity:1}
#E .ts-carte{position:absolute;border-radius:24px;overflow:hidden;background:#fff;transform-origin:var(--ox,50%) var(--oy,50%);transform:scale(.14);opacity:0;transition:transform .5s cubic-bezier(.32,.72,0,1),opacity .16s ease;will-change:transform;touch-action:none}
#E .ts-ouv.la .ts-carte{transform:none;opacity:1}
#E .ts-ouv.ferme .ts-carte{transition:transform .34s cubic-bezier(.32,.72,0,1),opacity .14s ease .2s}
#E .ts-carte img{-webkit-touch-callout:none}
#E .ts-carte>img:first-child{display:block;width:100%;height:100%;border-radius:0}
#E .ts-ch{position:absolute;height:auto;translate:-50% -50%;scale:.6;opacity:0;filter:drop-shadow(0 5px 6px rgba(10,20,40,.34));transition:scale .5s cubic-bezier(.3,1.4,.5,1),opacity .2s ease;transition-delay:calc(.22s + var(--i)*.07s)}
#E .ts-ouv.la .ts-ch{scale:1;opacity:1}#E .ts-ouv.ferme .ts-ch{transition-delay:0s;scale:1;opacity:1}
#E .ts-x{all:unset;position:absolute;z-index:3;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.88);color:#1C2B4B;display:grid;place-items:center;cursor:pointer;opacity:0;transition:opacity .2s ease;-webkit-tap-highlight-color:transparent}
#E .ts-x::before{content:"";position:absolute;inset:-6px}
#E .ts-ouv.la .ts-x{opacity:1;transition-delay:.2s}
#E .ts-bas{position:absolute;left:20px;right:20px;text-align:center;opacity:0;transform:translateY(12px);transition:opacity .25s ease,transform .4s cubic-bezier(.32,.72,0,1)}
#E .ts-ouv.la .ts-bas{opacity:1;transform:none;transition-delay:.2s}
#E .ts-bas p{margin:0 0 10px;font:500 16.5px/22px Jost,sans-serif;color:#fff;text-wrap:balance}
#E .ts-bas small{text-wrap:balance}
#E .ts-go{all:unset;box-sizing:border-box;display:grid;place-items:center;width:100%;height:54px;border-radius:27px;background:#fff;color:#1C2B4B;font:500 17px/1 Jost,sans-serif;cursor:pointer;transition:transform .12s ease-out;-webkit-tap-highlight-color:transparent}
#E .ts-go:active,#E .ts-b:active{transform:scale(.97)}
#E .ts-bas small{display:block;min-height:18px;margin-top:9px;font:400 13.6px/18px Jost,sans-serif;color:#fff}
#E .ts-pluie{position:absolute;inset:0;z-index:76;pointer-events:none;overflow:hidden}
#E .ts-pluie img{position:absolute;width:86px;height:auto;margin:-43px;filter:drop-shadow(0 8px 8px rgba(10,20,40,.3))}
html #E .ts-c{position:relative;box-sizing:border-box;margin:14px 0 6px;padding:0;border-radius:32px;overflow:hidden;isolation:isolate;background:#DCEBF8;color:var(--ts-fonce,#1C2B4B);box-shadow:0 14px 26px -16px rgba(20,24,50,.45);text-align:center;font-family:Jost,sans-serif}
html #E .ts-c.ts-s{color:#fff}
#E .ts-f{position:absolute;inset:-22px;z-index:-2;background-size:cover;background-position:50% 30%;filter:blur(6px) saturate(1.1);opacity:0;transition:opacity .3s ease}
#E .ts-prete .ts-f{opacity:1}
#E .ts-cx{all:unset;position:absolute;right:6px;top:6px;z-index:5;width:44px;height:44px;display:grid;place-items:center;color:#1C2B4B;cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .ts-cx::before{content:"";position:absolute;inset:6px;z-index:-1;border-radius:50%;background:rgba(255,255,255,.78);transition:transform .12s ease-out}#E .ts-cx:active::before{transform:scale(.9)}
#E .ts-cx svg{width:12px;height:12px}
#E .ts-t{display:block;font:700 25px/1.06 LoginailTitre,Jost,sans-serif;letter-spacing:-.02em;color:inherit}
#E .ts-c p{margin:0;font:400 15.5px/20px Jost,sans-serif;color:inherit;text-wrap:balance}
html #E .ts-secret{height:322px;touch-action:pan-y}
#E .ts-secret::before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(circle at 50% 8%,var(--ts-clair,#EEF6FD),transparent 62%),radial-gradient(ellipse 66% 30% at 50% 97%,var(--ts-clair,#EEF6FD) 45%,transparent)}
#E .ts-secret.ts-s::before{background:radial-gradient(circle at 50% 8%,var(--ts-nuit),transparent 62%),radial-gradient(ellipse 66% 30% at 50% 97%,var(--ts-nuit) 45%,transparent)}
#E .ts-secret>.ts-t{position:absolute;left:44px;right:44px;top:28px;font-size:34px;line-height:1;letter-spacing:-.03em;white-space:nowrap}
#E .ts-secret p{position:absolute;left:16px;right:16px;bottom:19px;font-weight:500;font-size:18px;line-height:22px}
#E .ts-ch3 img{position:absolute;left:50%;width:104px;height:auto;filter:drop-shadow(0 8px 8px rgba(10,20,40,.32));opacity:0;transition:opacity .3s ease}
#E .ts-prete .ts-ch3 img{opacity:1}
#E .ts-ch3 .ts-k0{margin-left:58px;top:92px;rotate:14deg}#E .ts-ch3 .ts-k1{margin-left:-156px;top:84px;rotate:-16deg}#E .ts-ch3 .ts-k2{margin-left:-138px;top:176px;width:84px;rotate:10deg}
#E .ts-dome{all:unset;position:absolute;left:50%;top:80px;width:176px;height:176px;margin-left:-88px;border-radius:50%;background:conic-gradient(from 200deg,#fff,#9FB0C6,#F4F8FC,#7F90A8,#fff,#AEBCCD,#fff);box-shadow:0 20px 30px -8px rgba(8,12,40,.55);cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;animation:tsTremble 3.6s ease-in-out 1s 3}
#E .ts-dome:focus-visible{outline:3px solid #fff;outline-offset:3px}
#E .ts-dome i{position:absolute;inset:17px;border-radius:50%;background:rgba(8,14,40,.55)}
#E .ts-dome b{--v:var(--ts-vif,#2F7DF0);--d:var(--ts-nuit,#1C2B4B);position:absolute;left:21px;right:21px;top:9px;height:134px;border-radius:50%;background:radial-gradient(circle at 34% 20%,rgba(255,255,255,.85) 0 5%,rgba(255,255,255,0) 32%),radial-gradient(circle at 50% 24%,color-mix(in srgb,var(--v) 55%,#fff),var(--v) 48%,color-mix(in srgb,var(--v) 72%,var(--d)) 78%);box-shadow:0 11px 0 color-mix(in srgb,var(--v) 45%,var(--d)),0 18px 16px rgba(0,0,0,.35),inset 0 -10px 18px rgba(0,0,0,.22);transition:transform .11s ease-out,box-shadow .11s ease-out}
#E .ts-dome.ts-doigt b,#E .ts-dome.ts-la b{transform:translateY(9px);box-shadow:0 2px 0 color-mix(in srgb,var(--v) 45%,var(--d)),0 4px 6px rgba(0,0,0,.35),inset 0 -10px 18px rgba(0,0,0,.22)}
#E .ts-dome.ts-doigt,#E .ts-dome.ts-la{animation:none}
#E .ts-attend .ts-dome::after{content:"";position:absolute;inset:6px;border-radius:50%;border:4px solid transparent;border-top-color:#fff;animation:tsTourne .8s linear infinite}
@keyframes tsTremble{0%,84%,100%{transform:none}87%{transform:rotate(-4deg)}90%{transform:rotate(4deg)}93%{transform:rotate(-3deg)}96%{transform:rotate(2deg)}}
html #E#E .ts-petite,html #E#E .ts-petite :is(.ts-t,p){text-align:left}
html #E .ts-petite{display:flex;align-items:center;gap:22px;min-height:212px;padding:17px 14px 17px 22px}
#E .ts-petite::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--ts-clair,#EEF6FD);opacity:.74}#E .ts-petite.ts-s::before{background:var(--ts-nuit);opacity:.6}
#E .ts-mini{all:unset;flex:none;width:100px;height:178px;border-radius:13px;overflow:hidden;background:rgba(255,255,255,.5);box-shadow:0 0 0 3px #fff,0 12px 20px -8px rgba(16,20,48,.5);transform:rotate(-3deg);cursor:pointer;-webkit-tap-highlight-color:transparent}
#E .ts-mini img{display:block;width:100%;height:100%;border-radius:0}
#E .ts-d{flex:1;min-width:0;align-self:stretch;display:flex;flex-direction:column;padding-top:8px}
#E .ts-d .ts-t{padding-right:30px}
html #E#E .ts-d p{margin:9px 0 14px;padding:0}
#E .ts-b{all:unset;box-sizing:border-box;display:grid;place-items:center;min-height:50px;margin-top:auto;padding:6px 8px;border-radius:25px;background:#2F4C7A;color:#fff;font:500 16px/1.15 Jost,sans-serif;text-align:center;cursor:pointer;box-shadow:0 14px 24px -14px rgba(20,24,50,.6);transition:transform .12s ease-out;-webkit-tap-highlight-color:transparent}
@media (max-width:360px){html #E .ts-petite{gap:16px;padding-left:18px}#E .ts-mini{width:86px;height:153px}#E .ts-t{font-size:21px}#E .ts-d p{font-size:14.5px}#E .ts-b{font-size:15px}#E .ts-rond:is(.ts-sans,.ts-brouillon){right:6px;width:58px;font-size:12.5px}#E .ts-rond:is(.ts-sans,.ts-brouillon) i{width:46px;height:46px;margin-bottom:1px}#E .ts-secret>.ts-t{font-size:25px;top:33px;left:36px;right:36px}}
@media (prefers-reduced-motion:reduce){#E .ts-dome{animation:none}#E .ts-carte,#E .ts-ch,#E .ts-bas{transform:none!important;scale:1!important;transition:opacity .18s ease!important;transition-delay:0s!important}#E .ts-ouv.ferme :is(.ts-carte,.ts-ch){opacity:0}}`;
  document.head.appendChild(st);
})();
