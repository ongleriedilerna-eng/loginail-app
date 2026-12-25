/* 17/12 (Marie : « il y a marqué plus de place sur ce téléphone, pourquoi ça fait ça ? », puis « quand elle change [sa photo, celle du salon],
   il faut supprimer l'ancienne ») : LES PHOTOS DE SON SITE VONT DANS LE COFFRE, PLUS DANS LA MÉMOIRE DU TÉLÉPHONE.
   Avant : chaque photo (Ma photo, le salon, la photo du haut, ses réalisations, et l'original gardé pour recadrer) était gardée EN ENTIER,
   écrite en texte (« data:image… »), dans son brouillon. Le brouillon vit dans la petite mémoire de la page (environ 5 Mo sur iPhone) :
   au bout d'une dizaine de photos, elle débordait → « Plus de place sur ce téléphone » dans Personnaliser, et RIEN n'était enregistré.
   Maintenant :
   · chaque photo écrite en texte part dans le coffre « photos-sites » (Supabase, le même que les photos des prestations, D80 :
     public, 300 Ko au plus, JPEG, 150 fichiers par pro, chacune seulement son dossier) ; le brouillon ne garde que son adresse
     (quelques dizaines de lettres au lieu de 300 à 500 Ko) ;
   · ça se fait tout seul : au démarrage (les brouillons d'avant sont rangés une fois), après chaque enregistrement du brouillon,
     et quand Personnaliser renvoie son site (« enregistre ») ; on n'envoie à Personnaliser (« pret ») qu'un brouillon déjà rangé ;
   · une photo qui n'est plus dans son site (changée, enlevée) est EFFACÉE du coffre (le ménage, 10 min de délai de sécurité) ;
   · sans internet, ou si le coffre refuse : rien ne change (la photo reste dans le brouillon comme avant, on réessaie plus tard).
   Les fichiers : photos-sites/<son id>/site-<empreinte>.jpg (même photo = même nom : jamais en double). Le dossier est à plat :
   « Supprimer mon compte » (presta-fiche.js, effaceTout) efface aussi ces photos. Chargé juste APRÈS app2.js et AVANT monsite.js
   (ses écouteurs de messages passent avant ceux de Mon site). */
/* 25/12 (Marie : « fais les deux », photos plus légères) : LES PETITES PHOTOS. Ses réalisations s'affichent en vignettes : le site téléchargeait 5 photos de 300 Ko
   pour ça (2,1 Mo par visiteuse, la limite gratuite de Supabase dépassée le 21/12). Maintenant chaque réalisation a aussi une petite photo dans le coffre
   (site-<empreinte>-p.jpg, 30 à 60 Ko), et son adresse finit par « #p » = « la petite existe ». Le site (pret.html, LGN_PETIT) montre la petite dans les vignettes
   et la grande quand on la touche. Sans « #p » (site pas encore passé par ici, envoi raté) : la grande partout, comme avant. */
(function () {
  if (typeof sb === "undefined" || typeof S === "undefined") return;
  const CLE = "loginail-brouillon", SEAU = "photos-sites", MAX = 300 * 1024 - 2048, PETIT = 3000, DELAI_MENAGE = 10 * 60e3;
  const LOCAL = /^https?:$/.test(location.protocol) && location.hostname !== "app.loginail.fr";
  const SITEO = LOCAL ? location.origin : "https://loginail.fr";
  const TROUVE = /data:image\/(?:jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+/g, A_DATA = /data:image\/(?:jpeg|jpg|png|webp);base64,/;
  const actif = () => !window.SB_DEMO && !!(S.user && S.user.id && S.site) && navigator.onLine !== false && !!(sb.storage && sb.storage.from);
  const lu = () => { try { return localStorage.getItem(CLE) || ""; } catch (e) { return ""; } };
  const rate = new Set();   /* une image illisible (rare) : on ne la retente pas à chaque fois, elle reste comme avant */
  const aRanger = s => { if (!s || s.length < PETIT || !A_DATA.test(s)) return []; return [...new Set(s.match(TROUVE) || [])].filter(d => d.length >= PETIT && !rate.has(d)); };
  const dire = t => { try { dit(t); } catch (e) {} };

  /* ---- une photo écrite en texte → un JPEG de 300 Ko au plus (réduite seulement si elle dépasse) ---- */
  const enBlob = d => { const b = atob(d.slice(d.indexOf(",") + 1)), o = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) o[i] = b.charCodeAt(i); return new Blob([o], { type: "image/jpeg" }); };
  const image = d => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = d; });
  const versBlob = (cv, q) => new Promise(ok => { try { cv.toBlob(b => ok(b), "image/jpeg", q); } catch (e) { ok(null); } });
  async function jpeg(d) {
    if (/^data:image\/jpe?g;/.test(d)) { const b = enBlob(d); if (b.size <= MAX) return b; }
    const im = await image(d); if (!im || !im.naturalWidth) return null;
    const base = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight));
    for (const k of [1, .85, .7, .55, .42]) for (const q of [.85, .76, .66]) {
      const cv = document.createElement("canvas"); cv.width = Math.max(1, Math.round(im.naturalWidth * base * k)); cv.height = Math.max(1, Math.round(im.naturalHeight * base * k));
      const g = cv.getContext("2d"); g.imageSmoothingQuality = "high"; g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height);
      const b = await versBlob(cv, q); if (b && b.size <= MAX) return b; }
    return null;
  }
  /* même photo = même nom (empreinte du texte) : deux téléphones, deux essais → un seul fichier */
  const empreinte = async d => { try { const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(d)); return [...new Uint8Array(h)].slice(0, 16).map(x => x.toString(16).padStart(2, "0")).join(""); }
    catch (e) { let a = 2166136261, b = 5381; for (let i = 0; i < d.length; i += 7) { const c = d.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = (b * 33) ^ c; } return (a >>> 0).toString(16) + (b >>> 0).toString(16) + d.length.toString(16); } };
  const deja = {};   /* texte → adresse, pour cette ouverture de l'appli */
  async function envoie(d) {
    if (deja[d]) return deja[d];
    const b = await jpeg(d); if (!b) return null;   /* une image illisible : elle reste comme avant */
    const ch = `${S.user.id}/site-${await empreinte(d)}.jpg`, seau = sb.storage.from(SEAU);
    const { error } = await seau.upload(ch, b, { contentType: "image/jpeg", cacheControl: "31536000", upsert: false });
    if (error && !/exist|duplicate|409/i.test(String(error.message || "") + " " + String(error.statusCode || error.status || ""))) throw error;
    const u = seau.getPublicUrl(ch).data.publicUrl; if (!u) return null;
    return (deja[d] = u);
  }
  /* toutes les photos d'un texte (brouillon) → { texte : adresse } ; s'arrête au 1er refus du coffre (plus de réseau, 150 fichiers…) */
  async function envoieTout(liste) {
    const m = {};
    for (const d of liste) { try { const u = await envoie(d); if (u) m[d] = u; else rate.add(d); } catch (e) { console.warn("coffre photos", e); break; } }
    return m;
  }
  /* ---- les petites photos : seulement ses réalisations (pas la photo du salon), une fois par photo ---- */
  const SANS_PETITE = /\/photos-sites\/[^"#/]+\/site-[0-9a-f]+\.jpg"/, GRANDE = /\/photos-sites\/([^"#/]+)\/(site-[0-9a-f]+)\.jpg$/, PETITE = [440, 560];
  const sansPetite = b => !b || !Array.isArray(b.photos) ? [] : [...new Set(b.photos.filter((p, i) => p && typeof p.url === "string" && i !== b.salon).map(p => p.url))]
    .filter(u => { const m = u.match(GRANDE); return m && m[1] === S.user.id && !rate.has(u); });
  async function faitPetite(u) {
    const r = await fetch(u); if (!r.ok) throw new Error("photo " + r.status);
    const o = URL.createObjectURL(await r.blob()); let b;
    try { const im = await image(o); if (!im || !im.naturalWidth) throw new Error("photo illisible");
      const k = Math.min(1, Math.max(PETITE[0] / im.naturalWidth, PETITE[1] / im.naturalHeight)), cv = document.createElement("canvas");
      cv.width = Math.max(1, Math.round(im.naturalWidth * k)); cv.height = Math.max(1, Math.round(im.naturalHeight * k));
      const g = cv.getContext("2d"); g.imageSmoothingQuality = "high"; g.fillStyle = "#fff"; g.fillRect(0, 0, cv.width, cv.height); g.drawImage(im, 0, 0, cv.width, cv.height);
      b = await versBlob(cv, .8); cv.width = cv.height = 0; } finally { URL.revokeObjectURL(o); }
    if (!b || b.size > MAX) throw new Error("petite photo");
    const m = u.match(GRANDE), { error } = await sb.storage.from(SEAU).upload(`${m[1]}/${m[2]}-p.jpg`, b, { contentType: "image/jpeg", cacheControl: "31536000", upsert: false });
    if (error && !/exist|duplicate|409/i.test(String(error.message || "") + " " + String(error.statusCode || error.status || ""))) throw error;
  }
  async function petites() {
    let b; try { b = JSON.parse(lu()); } catch (e) { return; }
    const faites = new Set(), moi = S.user.id;
    for (const u of sansPetite(b)) { try { await faitPetite(u); faites.add(u); } catch (e) { rate.add(u); console.warn("petite photo", e); } }   /* ratée : on réessaie à la prochaine ouverture */
    if (!faites.size || !S.user || S.user.id !== moi) return;
    /* relu À LA FIN, comme pour les grandes : on n'ajoute que « #p », un changement fait entre-temps n'est jamais écrasé */
    try { const b2 = JSON.parse(lu()); let n = 0; (b2.photos || []).forEach((p, i) => { if (p && faites.has(p.url) && i !== b2.salon) { p.url += "#p"; n++; } }); if (n) localStorage.setItem(CLE, JSON.stringify(b2)); } catch (e) { console.warn(e); }
  }
  /* à part de l'envoi des grandes : une nouvelle photo n'attend jamais que les petites soient faites ; le ménage passe après */
  let petitesEnCours = null;
  const petitesPlus = () => petitesEnCours || (petitesEnCours = petites().catch(e => console.warn(e)).finally(() => { petitesEnCours = null; menagePlus(); }));
  const remplace = (s, m) => { for (const d in m) s = s.split(d).join(m[d]); return s; };

  /* ---- le brouillon du téléphone : ses photos partent, il ne garde que les adresses ---- */
  let enCours = null, tPlan = 0;
  function range() {
    if (enCours) return enCours;
    return enCours = (async () => {
      if (!actif()) return false;
      const liste = aRanger(lu()); if (!liste.length) { petitesPlus(); return true; }
      const m = await envoieTout(liste); if (!Object.keys(m).length) return false;
      /* relu À LA FIN : un changement fait pendant l'envoi n'est jamais écrasé (on remplace seulement les photos envoyées) */
      const s = lu(), s2 = remplace(s, m);
      if (s2 !== s) { try { JSON.parse(s2); localStorage.setItem(CLE, s2); } catch (e) { console.warn(e); return false; } }
      petitesPlus();
      return true;
    })().catch(e => { console.warn(e); return false; }).finally(() => { enCours = null; if (actif() && aRanger(lu()).length && !window.__coffreStop) plan(30000); });
  }
  const plan = (ms) => { clearTimeout(tPlan); tPlan = setTimeout(range, ms == null ? 1200 : ms); };
  window.__coffrePhotos = { range, menage: () => menage(true), aRanger: () => aRanger(lu()).length };

  /* après chaque enregistrement du brouillon (Mon site, photos.js, Personnaliser…) : s'il y a des photos en texte, elles partiront */
  { const s0 = Storage.prototype.setItem;
    Storage.prototype.setItem = function (k, v) { s0.call(this, k, v);
      if (this === localStorage && k === CLE && typeof v === "string" && (v.length >= PETIT && A_DATA.test(v) || SANS_PETITE.test(v) && S.user && (() => { try { return sansPetite(JSON.parse(v)).length; } catch (e) { return 0; } })())) plan(); }; }
  /* au démarrage : dès que son compte et son site sont là (les brouillons d'avant sont rangés une fois) */
  { let n = 0; const t = setInterval(() => { if (S.user && S.site) { clearInterval(t); plan(800); } else if (++n > 150) clearInterval(t); }, 2000); }
  addEventListener("online", () => plan(1500));

  /* ---- Personnaliser (loginail.fr, dans un cadre) ---- */
  let bloqueDepuis = 0;
  addEventListener("message", m => {
    if (m.origin !== SITEO || !m.data || typeof m.data !== "object" || m.data._coffre) return;
    const d = m.data;
    /* « pret » : la page pont range le brouillon dans SA mémoire (loginail.fr) ; on attend qu'il soit léger (elle redemande toutes les 0,8 s), 25 s au plus */
    if (d.loginail === "pret") {
      if (!actif() || !aRanger(lu()).length) { bloqueDepuis = 0; return; }
      if (!bloqueDepuis) bloqueDepuis = Date.now();
      if (Date.now() - bloqueDepuis > 25000) return;
      m.stopImmediatePropagation(); range(); return;
    }
    /* « enregistre » : son site revient avec ses nouvelles photos en texte → elles partent d'abord, Mon site reçoit un site léger */
    if (d.loginail === "enregistre" && d.br && typeof d.br === "object" && !d.rien && actif()) {
      let s; try { s = JSON.stringify(d.br); } catch (e) { return; }
      const liste = aRanger(s); if (!liste.length) return;
      m.stopImmediatePropagation();
      const suite = br => dispatchEvent(new MessageEvent("message", { data: Object.assign({}, d, { br, _coffre: 1 }), origin: m.origin, source: m.source }));
      const t = setTimeout(() => dire("Je range tes photos…"), 600);
      envoieTout(liste).then(mp => { clearTimeout(t); let br = d.br; if (Object.keys(mp).length) try { br = JSON.parse(remplace(s, mp)); } catch (e) { br = d.br; } suite(br); },
        () => { clearTimeout(t); suite(d.br); });
    }
  });

  /* ---- le ménage : une photo du coffre qui n'est plus dans son site (changée, enlevée) est effacée ----
     seulement les photos du site (« site-… », jamais celles des prestations), plus vieilles que 10 min (une photo qui vient d'arriver
     d'un autre téléphone attend), et seulement quand son site est bien parti sur le serveur (rien en attente). */
  let tMen = 0, dernierMenage = 0;
  const menagePlus = () => { clearTimeout(tMen); tMen = setTimeout(() => menage(false), 15000); };
  async function menage(force) {
    if (!actif()) return 0;
    if (!force && Date.now() - dernierMenage < 60000) return 0;
    if (typeof _aEnvoyer !== "undefined" && _aEnvoyer) { menagePlus(); return 0; }
    if (aRanger(lu()).length) return 0;
    dernierMenage = Date.now();
    const moi = S.user.id, seau = sb.storage.from(SEAU), tous = [];
    try {
      for (let de = 0; de < 1000; de += 100) {
        const { data, error } = await seau.list(moi, { limit: 100, offset: de, search: "site-" }); if (error) throw error;
        (data || []).forEach(f => { if (f && f.name && f.id) tous.push(f); });
        if (!data || data.length < 100) break;
      }
    } catch (e) { console.warn("coffre photos (liste)", e); return 0; }
    let refs = lu() + (window.__photoEnlevee || ""); try { refs += JSON.stringify((S.site && S.site.donnees) || {}); } catch (e) {}
    const vieux = f => { const t = Date.parse(f.created_at || f.updated_at || ""); return !t || Date.now() - t > DELAI_MENAGE; };
    /* une petite photo part avec sa grande (ou si son site ne la montre plus) */
    const sert = n => refs.includes(`/${moi}/` + (/-p\.jpg$/.test(n) ? n.replace("-p.jpg", ".jpg#p") : n));
    const partir = tous.filter(f => /^site-[0-9a-f]+(-p)?\.jpg$/.test(f.name) && !sert(f.name) && vieux(f)).map(f => `${moi}/${f.name}`);
    if (!partir.length) return 0;
    try { const { error } = await seau.remove(partir); if (error) throw error; } catch (e) { console.warn("coffre photos (ménage)", e); return 0; }
    return partir.length;
  }
})();
