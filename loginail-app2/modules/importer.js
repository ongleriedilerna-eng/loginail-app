/* Loginail · importer ses clientes (22/11, Marie : « Oui, corrige »).
   La fenêtre et les étapes par appli restent dans suite.js ; ici : lire les fichiers, ranger les numéros, éviter les doublons, dire ce qui est à vérifier.
   On écoute sur window (avant document) pour remplacer la lecture de suite.js sans modifier ce fichier.
   Tout est lu dans le téléphone : le fichier n'est envoyé nulle part. */
(function () {
  const BROUILLON = "loginail-import-brouillon";
  const plat = s => String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const net = s => String(s ?? "").replace(/\s+/g, " ").trim();
  const maj = s => net(s).replace(/(^|[\s'’-])(\p{Ll})/gu, (x, a, b) => a + b.toUpperCase());
  const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;

  /* ---- les numéros : toujours « 06 12 34 56 78 », comme sur le site, pour retrouver la cliente quand elle réserve ---- */
  const numero = v => {
    const brut = net(v).replace(/\.0$/, "");
    if (!brut || /\d[.,]?\d*e\+\d+/i.test(brut)) return null;
    let d = brut.replace(/\(0\)/g, "").replace(/\D/g, "").replace(/^00/, "");
    if (/^330\d{9}$/.test(d)) d = d.slice(2);
    else if (/^33[1-9]\d{8}$/.test(d) || /^(262|590|594|596)[1-9]\d{8}$/.test(d)) d = "0" + d.slice(-9);
    else if (/^[67]\d{8}$/.test(d) && !/^\+/.test(brut)) d = "0" + d;   /* Excel enlève le 0 du début */
    if (/^0[1-9]\d{8}$/.test(d)) return d.replace(/(\d\d)(?=\d)/g, "$1 ");
    return /^(\+|00)/.test(brut) && d.length >= 8 && d.length <= 15 ? "+" + d : d.length >= 8 && d.length <= 15 ? d : null;
  };
  const cle = v => (numero(v) || "").replace(/\D/g, "");
  const portable = v => /^0[67]\d{8}$/.test(cle(v));
  const choisit = liste => {   /* plusieurs numéros : le portable passe avant le fixe */
    const t = liste.flatMap(v => String(v ?? "").split(/\s*[/,;|\n]\s*/)).map(numero).filter(Boolean);
    return t.find(portable) || t[0] || null;
  };

  /* ---- les colonnes ---- */
  const DE = "(?: (?:du |de la |de l )?(?:client|cliente|customer|contact))?", AV = "(?:(?:client|cliente|customer|contact) )?";
  const COL = {
    prenom: new RegExp(`^${AV}(?:prenoms?|first ?name|given name)${DE}$`),
    nom: new RegExp(`^${AV}(?:nom|noms|nom de famille|last ?name|surname|family name)$`),
    nomPrenom: new RegExp(`^noms? (?:et )?prenoms?${DE}$`),
    entier: /^(nom complet|prenoms? (et )?noms?|nom (du |de la |de l )?(client|cliente|contact)|client|cliente|clients|clientes|customer|contact|name|full ?name|display name|(client|customer|contact) (full )?name)$/
  };
  const colTel = h => /\b(tel|tels|telephones?|phones?|telephone\d|mobiles?|portables?|gsm|cell|cellphone|whatsapp)\b/.test(h) && !/\b(pays|country|indicatif|prefixe|consent\w*|accord|opt|verifie|verified|type)\b/.test(h);
  const colonnes = ligne => {
    const h = ligne.map(plat), ou = r => h.findIndex(x => r.test(x));
    const c = { prenom: ou(COL.prenom), nom: ou(COL.nom), nomPrenom: ou(COL.nomPrenom), entier: ou(COL.entier), tels: h.map((x, i) => colTel(x) ? i : -1).filter(i => i >= 0) };
    const noms = [c.prenom, c.nom, c.nomPrenom, c.entier].filter(i => i >= 0).length;
    if (!noms || ligne.some(x => /\d{8}/.test(String(x ?? "").replace(/[ .-]/g, "")))) return null;
    c.score = noms + c.tels.length;
    return c.score > 1 || ligne.filter(x => net(x)).length === 1 || h.some(x => /mail/.test(x)) ? c : null;
  };
  const entete = L => {
    for (let i = 0; i < Math.min(L.length, 15); i++) { const c = colonnes(L[i]); if (c) return { i, c }; }
    return null;
  };

  /* un tableau : guillemets, virgules et retours à la ligne dans les cases */
  const tableau = (t, sep) => {
    const L = []; let l = [], x = "", q = false;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if (q) { if (c !== '"') x += c; else if (t[i + 1] === '"') { x += c; i++; } else q = false; }
      else if (c === '"' && !x.trim()) { q = true; x = ""; }
      else if (c === sep) { l.push(x); x = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; l.push(x); L.push(l); l = []; x = ""; }
      else x += c;
    }
    l.push(x); L.push(l);
    return L.filter(r => r.some(v => net(v)));
  };

  const deLignes = L => {
    const e = entete(L);
    if (!e) {
      /* sans titres de colonnes, on lit seulement ce qui ressemble vraiment à « prénom, nom, numéro » */
      const estTel = v => /^[+()\d\s./-]+$/.test(net(v)) && !!numero(v);
      const avec = L.filter(r => r.some(estTel));
      if (L.every(r => r.filter(v => net(v)).length === 1)) return L.map(r => lisLigne(net(r.join(" ")))).filter(Boolean);
      if (avec.length !== L.length) return null;
      return L.map(r => {
        const mots = r.map(net).filter(v => v && !/[@\d]/.test(v)).slice(0, 2).join(" ").split(" ").filter(Boolean);
        return { prenom: maj(mots.shift()), nom: maj(mots.join(" ")) || null, telephone: choisit(r.filter(estTel)) };
      });
    }
    const c = e.c;
    return L.slice(e.i + 1).map(r => {
      const de = i => i >= 0 ? net(r[i]) : "";
      let prenom = de(c.prenom), nom = de(c.nom);
      if (!prenom) {
        const inverse = de(c.nomPrenom), mots = (inverse || de(c.entier) || nom).split(" ").filter(Boolean);
        prenom = (inverse ? mots.pop() : mots.shift()) || ""; nom = mots.join(" ");
      } else if (!nom && c.entier >= 0 && de(c.entier) !== prenom) {
        const t = de(c.entier); nom = t.startsWith(prenom + " ") ? t.slice(prenom.length + 1) : t;
      }
      const cases = c.tels.map(i => r[i]).filter(v => net(v)), tel = choisit(cases);
      return { prenom: maj(prenom), nom: maj(nom) || null, telephone: tel, illisible: cases.length > 0 && !tel };
    }).filter(x => (x.prenom || x.telephone) && !/^total\b/i.test(x.prenom));
  };

  const deTexte = t => {
    let mieux = null;
    for (const sep of [";", ",", "\t"]) { const L = tableau(t, sep), e = entete(L); if (e && (!mieux || e.c.score > mieux.s)) mieux = { L, s: e.c.score }; }
    if (mieux) return deLignes(mieux.L);
    const un = t.split(/\r?\n/).find(x => x.trim()) || "", sep = [";", "\t", ","].find(s => un.includes(s));
    return deLignes(tableau(t, sep || ";"));
  };

  const deVcf = t => t.replace(/=\r?\n(?==)/g, "").replace(/\r?\n[ \t]/g, "").split(/BEGIN:VCARD/i).slice(1).map(bloc => {
    const v = k => [...bloc.matchAll(new RegExp(`^(?:[\\w-]+\\.)?${k}((?:;[^:\\r\\n]*)?):([^\\r\\n]*)`, "gim"))].map(m => {
      let x = m[2];
      if (/quoted-printable/i.test(m[1])) try { x = decodeURIComponent(x.replace(/%/g, "%25").replace(/=([0-9a-f]{2})/gi, "%$1")); } catch (e) {}
      return x.trim();
    });
    const propre = s => net(String(s || "").replace(/\\([,;\\])/g, "$1")), n = (v("N")[0] || "").replace(/\\;/g, "\u0001").split(";").map(x => x.replace(/\u0001/g, ";"));
    let prenom = propre(n[1]), nom = propre(n[0]);
    if (!prenom) { const mots = (propre(v("FN")[0]) || nom).split(" ").filter(Boolean); prenom = mots.shift() || ""; nom = mots.join(" "); }
    const tels = v("TEL"), tel = choisit(tels.map(x => x.replace(/^tel:/i, "")));
    return { prenom: maj(prenom), nom: maj(nom) || null, telephone: tel, illisible: tels.length > 0 && !tel };
  }).filter(x => x.prenom || x.telephone);

  const decode = buf => {
    const o = new Uint8Array(buf);
    if (o[0] === 0xff && o[1] === 0xfe) return new TextDecoder("utf-16le").decode(o);
    if (o[0] === 0xfe && o[1] === 0xff) return new TextDecoder("utf-16be").decode(o);
    try { return new TextDecoder("utf-8", { fatal: true }).decode(o); } catch (e) { return new TextDecoder("windows-1252").decode(o); }   /* vieux fichiers Excel */
  };

  let lecteur = null;
  const excel = () => lecteur || (lecteur = new Promise((ok, ko) => {
    if (window.XLSX) return ok(window.XLSX);
    const s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js";
    s.onload = () => ok(window.XLSX); s.onerror = () => { lecteur = null; s.remove(); ko(); };
    document.head.appendChild(s);
  }));
  const litFichier = async f => {
    const buf = await f.arrayBuffer(), o = new Uint8Array(buf.slice(0, 4));
    if ((o[0] === 0x50 && o[1] === 0x4b) || (o[0] === 0xd0 && o[1] === 0xcf)) {
      const X = await excel(), w = X.read(buf, { type: "array" });
      const feuilles = w.SheetNames.map(n => X.utils.sheet_to_json(w.Sheets[n], { header: 1, raw: true, defval: "", blankrows: false }).map(r => r.map(String))).filter(L => L.length);
      const L = feuilles.find(entete) || feuilles[0];
      return L ? deLignes(L) : [];
    }
    if (o[0] === 0x25 && o[1] === 0x50 && o[2] === 0x44 && o[3] === 0x46) return null;   /* un PDF */
    const t = decode(buf).replace(/^﻿/, "");
    return /BEGIN:VCARD/i.test(t) ? deVcf(t) : deTexte(t);
  };

  /* ---- la liste qu'elle relit : une cliente par ligne ---- */
  let lues = new Map();   /* ligne → colonnes d'origine, pour garder « Marie Claire » en prénom */
  function lisLigne(brute) {
    let l = net(brute), ig = null;
    if (lues.has(l)) return { ...lues.get(l) };
    l = net(l.replace(/(^|\s)@([\w.]{2,30})(?=\s|$)/, (x, a, p) => { ig = p.toLowerCase().replace(/\.+$/, ""); return " "; }));
    /* un vrai numéro français d'abord : « Léa 2 06… » garde son 2 dans le nom */
    const m = l.match(/(?:^|[\s;,:])((?:\+33|0033) ?(?:\(0\) ?)?[1-9](?:[ .-]?\d){8}|0[1-9](?:[ .-]?\d){8})$/) || l.match(/(?:^|[\s;,:])(\+?\d[\d .\-()/]{6,}\d)$/), tel = m ? choisit([m[1]]) : null;
    const mots = net((m ? l.slice(0, m.index) : l).replace(/[;,\t]+/g, " ")).split(" ").filter(Boolean);
    if (!mots.length && !ig && !m) return null;
    const c = { prenom: mots.length ? maj(mots[0]) : ig ? "@" + ig : "", nom: maj(mots.slice(1).join(" ")) || null, telephone: tel, illisible: !!m && !tel };
    if (ig) c.instagram = ig;
    return c;
  }
  const ecrit = c => {
    const l = net([c.prenom, c.nom, c.telephone].filter(Boolean).join(" "));
    lues.set(l, c); return l;
  };

  /* ---- doublons et points à vérifier ---- */
  const prepare = (texte, existantes) => {
    const noms = new Map(), tels = new Set(), insta = new Set(), ajouts = [], verif = [];
    let deja = 0;
    const connait = c => {
      const n = plat(nomCli(c)) || nomCli(c), t = cle(c.telephone);
      if (!noms.has(n)) noms.set(n, []);
      noms.get(n).push(t);
      if (t) tels.add(t + "|" + plat(c.prenom));
      if (c.instagram) insta.add(String(c.instagram).toLowerCase());
    };
    existantes.forEach(connait);
    const L = texte.split(/\n+/).map(lisLigne).filter(Boolean);
    [...L.filter(c => c.telephone), ...L.filter(c => !c.telephone)].forEach(c => {
      const t = cle(c.telephone);
      if (!c.prenom) { verif.push([c.telephone || "Une ligne sans nom", "pas de prénom, pas importé"]); return; }
      if ((t && tels.has(t + "|" + plat(c.prenom))) || (c.instagram && insta.has(c.instagram))) { deja++; return; }
      const illisible = c.illisible, x = { ...c }; delete x.illisible;
      const n = plat(nomCli(x)) || nomCli(x), memes = noms.get(n);
      if (memes) {
        if (!t) { deja++; if (illisible) verif.push([nomCli(x), "numéro illisible, pas importé"]); return; }
        if (memes.some(m => !m)) { deja++; verif.push([nomCli(x), `déjà là sans numéro : ajoute le ${x.telephone} dans sa fiche`]); return; }
        /* l'agenda retrouve une cliente par son nom : deux noms pareils enverraient le rappel à la mauvaise */
        x.nom = net(`${x.nom || ""} (${t.slice(-4)})`);
        verif.push([nomCli(x), "même nom qu’une autre : fin du numéro ajoutée"]);
        noms.get(n).push(t);
      } else if (illisible) verif.push([nomCli(x), "numéro illisible, pas de SMS"]);
      else if (!t) verif.push([nomCli(x), "sans numéro, pas de SMS"]);
      else if (/^0[1-589]/.test(t)) verif.push([nomCli(x), "numéro fixe, pas de SMS"]);
      else if (!portable(t) && !/^(262|269|590|594|596|687|689)/.test(t)) verif.push([nomCli(x), "numéro à relire, SMS pas garanti"]);
      connait(x); ajouts.push(x);
    });
    return { ajouts, verif, deja };
  };
  const liste = v => v.map(([qui, quoi]) => `<li><b>${esc(qui)}</b><span>${esc(quoi)}</span></li>`).join("");

  const st = document.createElement("style");
  st.textContent = `.imp-bilan:empty{display:none}.imp-bilan{margin-top:10px;font-size:13px;line-height:1.4;color:var(--v-doux,#6B625C);text-align:left}
.imp-bilan summary{cursor:pointer;padding:8px 0;color:var(--v-fonce,#1E1C1B)}
.imp-liste{list-style:none;margin:0;padding:0;text-align:left}
.imp-liste li{padding:9px 0;border-bottom:1px solid rgba(30,28,27,.08);font-size:14px;line-height:1.35;overflow-wrap:anywhere}
.imp-liste b{display:block;font-weight:500}.imp-liste span{color:var(--v-doux,#6B625C);font-size:13px}`;
  document.head.appendChild(st);

  addEventListener("input", e => {
    if (e.target.id !== "s5-liste") return;
    const b = E.querySelector('[data-s5="pl-ok"]'); if (!b) return;
    let z = E.querySelector(".imp-bilan");
    if (!z) { z = document.createElement("div"); z.className = "imp-bilan"; z.setAttribute("aria-live", "polite"); b.before(z); }
    const r = prepare(e.target.value, S.clientes), n = r.ajouts.length, ouvert = !!z.querySelector("details[open]");
    b.disabled = !e.target.value.trim();
    b.textContent = n ? `Ajouter ${pluriel(n, "cliente")}` : "Ajouter";
    z.innerHTML = (r.deja ? `<div>${r.deja} déjà dans ta liste ou en double</div>` : "")
      + (r.verif.length ? `<details${ouvert ? " open" : ""}><summary>${r.verif.length} à vérifier · voir</summary><ul class="imp-liste">${liste(r.verif)}</ul></details>` : "");
  });

  addEventListener("change", async e => {
    if (e.target.id !== "s5-fic") return;
    e.stopPropagation();
    const f = e.target.files && e.target.files[0]; if (!f) return;
    let L;
    try { L = await litFichier(f); }
    catch (x) { e.target.value = ""; return dit("Ce fichier ne s’ouvre pas. Vérifie ta connexion et réessaie."); }
    e.target.value = "";
    if (!L) return dit("Je n’arrive pas à lire ce fichier. Il me faut des colonnes Nom et Téléphone.");
    if (!L.length) return dit("Aucune cliente trouvée dans ce fichier");
    const z = E.querySelector("#s5-liste"); if (!z) return;
    z.value = (z.value.trim() ? z.value.trim() + "\n" : "") + L.map(ecrit).join("\n");
    z.dispatchEvent(new Event("input", { bubbles: true }));
    dit("Vérifie la liste, puis touche « Ajouter »");
  }, true);

  /* le serveur rend 1 000 fiches au plus à la fois */
  const toutes = async () => {
    let tout = [];
    for (let i = 0; ; i += 1000) {
      const q = sb.from("clientes").select("*").order("prenom");
      if (typeof q.range !== "function") { const { data, error } = await q; if (error) throw error; return data; }   /* salon d'essai */
      const { data, error } = await q.order("id").range(i, i + 999);
      if (error) throw error;
      tout = tout.concat(data);
      if (data.length < 1000) return tout;
    }
  };

  addEventListener("click", async e => {
    const b = e.target.closest && e.target.closest('[data-s5="pl-ok"]'); if (!b) return;
    e.stopPropagation(); e.preventDefault();
    if (b.disabled) return;
    const z = E.querySelector("#s5-liste");
    ajoute(z.value, b, () => { try { localStorage.removeItem(BROUILLON); } catch (x) {} });
  }, true);

  /* l'envoi, commun à la liste écrite d'un bloc (fichier, copier-coller) et aux lignes « Écrire mes clientes ».
     24/12 (Marie : « il y a marqué écrire mes clientes […] de nouveau prénom, nom […] il n'y avait plus les clientes que j'avais notées ») :
     - ce qu'elle a écrit reste affiché jusqu'à ce que la fenêtre se ferme (avant : les lignes se vidaient pendant « Un instant… ») ;
     - une fois enregistrées, la fenêtre se ferme tout de suite : la liste relue juste avant suffit, plus de deuxième lecture qui pouvait rater
       et laisser une page vide avec « Ça n'a pas marché » alors que c'était enregistré ;
     - revenue en arrière pendant l'envoi : rien ne se ferme ni ne s'ouvre à sa place, la page derrière se met à jour.
     Rend « true » quand c'est enregistré. */
  let ENVOI = false;
  async function ajoute(texte, b, oublie) {
    if (ENVOI) return false;
    const avant = b.textContent, la = () => b.isConnected && E.classList.contains("fe");
    ENVOI = true; b.disabled = true; b.textContent = "Un instant…";
    const remet = mot => { b.disabled = false; b.textContent = avant; dit(mot); return false; };
    try {
      const eues = await toutes(), r = prepare(texte, eues), n = r.ajouts.length;
      if (!n && !r.verif.length) {
        /* un premier essai les avait enregistrées sans que la réponse revienne (internet coupé) : c'est fini, on le dit et on ferme */
        if (!prepare(texte, S.clientes || []).ajouts.length) return remet("Ces clientes sont déjà dans ta liste");
        S.clientes = eues; oublie(); if (la()) ferme(); rendu(); if (window.__ppGuide) window.__ppGuide.maj();
        dit("Elles sont bien dans ta liste ✓"); return true;
      }
      if (n) {
        const { data, error } = await sb.from("clientes").insert(r.ajouts).select();   /* en un seul envoi : tout ou rien */
        if (error) throw error;
        oublie(); lues = new Map();
        const vraies = eues.filter(c => !c.exemple);   /* les clientes d'exemple partent dès la première vraie */
        S.clientes = vraies.concat(data || []).sort((x, y) => String(x.prenom || "").localeCompare(String(y.prenom || ""), "fr"));
        /* très longue liste : le serveur n'en rend que 1 000 à la fois, on relit tout (raté = la liste viendra à la prochaine ouverture) */
        if ((data || []).length !== n) try { S.clientes = await toutes(); } catch (x) { console.error(x); }
      }
      const titre = n ? `${pluriel(n, "fiche")} ajoutée${n > 1 ? "s" : ""}` : "Aucune fiche ajoutée", ouverte = la(), resume = ouverte && (r.verif.length || r.deja);
      if (ouverte && !resume) ferme();
      rendu();
      if (resume) {
        const sous = [r.deja && `${r.deja} déjà là ou en double`, r.verif.length && `${r.verif.length} à vérifier`].filter(Boolean).join(" · ");
        /* 24/12, le vrai bug de Marie : la flèche ‹ de ce résumé ramenait à « Écrire mes clientes », vide et bloquée sur « Un instant… ».
           Enregistrées = cette page est finie, le résumé la remplace (la croix ou « C'est noté »). Rien d'ajouté = ‹ la ramène à ses lignes, à corriger. */
        if (n) { if (window.__rfOublie) window.__rfOublie(); } else { b.disabled = false; b.textContent = avant; }
        ouvre(`<h3>${titre}</h3><div class="sous">${sous}</div><ul class="imp-liste">${liste(r.verif)}</ul><button class="btn" data-a="fermer" style="margin-top:14px">C’est noté</button>`);
      }
      if (window.__ppGuide) window.__ppGuide.maj();
      dit(n ? titre + " ✓" : titre);
      return !!n;
    } catch (x) { console.error(x); return remet("Oups, ça n’a pas marché. Réessaie."); }
    finally { ENVOI = false; }
  }

  /* =====================================================================
     16/12 (Marie : « il ne faut pas que ça ouvre une nouvelle fiche […] elle a juste à écrire et appuyer sur la flèche de son clavier »)
     Importer › « Les écrire à la main » : une ligne par cliente, Prénom | Nom | Téléphone, rien d'autre.
     - la touche du clavier de l'iPhone = la case d'après ; 23/12 (Marie : « que la flèche du clavier devienne bleue ») : enterkeyhint="go", la seule
       touche bleue avec une flèche (« next » donne la même en gris) ;
     - 24/12 (Marie : « la flèche bleue, là où il y a le clavier, pas à côté de ajouter ») : le clavier des gros chiffres (tel, numeric) n'a pas cette touche ;
       type="number" SANS inputmode ouvre celui qui l'a, chiffres en haut, touche bleue à la même place que pour le nom. Une case « number » n'accepte ni
       espaces ni « + » : pendant qu'elle écrit, des chiffres seuls (« + » devient 00) ; dès qu'elle en sort, la case repasse en « tel », joli numéro ;
     - un numéro français complet (10 chiffres) passe tout seul à la ligne d'après ;
     - 23/12 (Marie : « le bouton suivant son nom, suivant son téléphone, je le veux pas […] je veux que le bouton ajouter tant de clientes ») : un seul
       bouton au-dessus du clavier, « Ajouter 3 clientes » ; la liste défile dans sa carte, le bouton ne bouge jamais ;
     - il y a toujours une ligne vide en bas ; une ligne vidée disparaît ;
     - ce qui est écrit est gardé (fenêtre fermée, appli quittée) jusqu'à « Ajouter » ;
     - « Ajouter » = le même contrôle que l'import (doublons, numéros fixes ou illisibles, même nom). Pour tous les salons, toutes les couleurs.
     ===================================================================== */
  const MAIN = "loginail-import-main";
  const stM = document.createElement("style");
  stM.textContent = `
html body #E .feuille .im-main .v9s-tete p{margin-top:2px}
html body #E .im-tab{margin:14px 16px 0;background:#fff;border-radius:18px;overflow:hidden auto;overscroll-behavior:contain;scrollbar-width:none}
html body #E .im-tab::-webkit-scrollbar{display:none}
html body #E .im-main .im-ok{touch-action:manipulation}
html body #E .im-main.im-ecrit .imp-bilan{display:none}
html body #E .im-l{display:grid;grid-template-columns:1fr 1fr 1.32fr;position:relative}
html body #E .im-l+.im-l::before{content:"";position:absolute;left:14px;right:0;top:0;height:.5px;background:var(--n9-trait,rgba(31,43,64,.08));transform:scaleY(1)}
html body #E .im-l input{all:unset;box-sizing:border-box;min-width:0;width:100%;height:50px;padding:0 10px 0 14px;font:400 16px/1.3 Jost,sans-serif;color:var(--n9-nuit,#1C2B4B);-webkit-text-fill-color:currentColor;background:transparent;transition:background .15s ease-out;cursor:text}
html body #E .im-l input+input{box-shadow:inset .5px 0 0 var(--n9-trait,rgba(31,43,64,.08));padding-left:10px}
/* 25/12 (Marie : « que ça s'écrive de manière espacée ») : 06 12 34 56 78 PENDANT qu'elle écrit. La case « number » (touche bleue) refuse les espaces :
   c'est l'écriture qui décale les chiffres deux par deux (les chiffres de Jost ; outils/fabrique-police-numero.py), le numéro enregistré ne change pas */
@font-face{font-family:'Loginail Numero';font-weight:400;font-display:block;src:url(data:font/woff2;base64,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) format('woff2')}
html body #E .im-l input[data-k="t"]{font-family:'Loginail Numero',Jost,sans-serif;font-feature-settings:"calt" 1;letter-spacing:0}
html body #E .im-l input[type="number"]{-webkit-appearance:none;-moz-appearance:textfield;appearance:textfield}
html body #E .im-l input::-webkit-inner-spin-button,html body #E .im-l input::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
html body #E .im-l input::placeholder{color:#A9B2C0;-webkit-text-fill-color:#A9B2C0;opacity:1}
html body #E .im-l input:focus{background:var(--n9-past,#E6F1FB)}
html body #E .im-main.im-envoi .im-tab{opacity:.55;pointer-events:none;transition:opacity .2s ease-out}
html body #E .im-l.im-neuve{animation:im-neuve .22s cubic-bezier(.2,.9,.3,1)}
@keyframes im-neuve{from{opacity:0;transform:translateY(-6px)}}
html body #E .im-main .imp-bilan{margin:10px 20px 0}
html body #E .im-main .im-ok{display:block;width:calc(100% - 32px);margin:14px 16px 0}
/* petit iPhone, clavier ouvert : tout se resserre pour garder deux lignes au-dessus du clavier */
@media (max-height:600px){html body #E .im-tab{margin-top:4px}html body #E .im-main .im-ok{margin-top:8px}html body #E .im-main.im-ecrit .v9s-tete p{display:none}html body #E .im-main.im-ecrit .im-l input{height:42px}html body #E#E#E .feuille .im-main.im-ecrit .btn.im-ok{height:44px;min-height:44px;padding-top:0;padding-bottom:0}}
@media (max-width:350px){html body #E .im-l{grid-template-columns:1fr 1fr 1.5fr}html body #E .im-l input{padding:0 6px 0 10px}html body #E .im-l input+input{padding-left:7px}}
@media (prefers-reduced-motion:reduce){html body #E .im-l.im-neuve{animation:none}}`;
  document.head.appendChild(stM);

  const champ = (k, v, ph) => `<input data-k="${k}" value="${esc(v || "")}" placeholder="${ph}" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="go"${k === "t" ? ` type="${v ? "tel" : "number"}"` : ' autocapitalize="words"'} aria-label="${ph}">`;
  const ligneM = (r = {}) => `<div class="im-l">${champ("p", r.p, "Prénom")}${champ("n", r.n, "Nom")}${champ("t", r.t, "Téléphone")}</div>`;
  /* la case du téléphone : « number » pour écrire (la touche bleue), « tel » pour montrer le numéro */
  const chiffresM = v => { const t = String(v || "").trim(); return (/^\+/.test(t) ? "00" : "") + t.replace(/\(0\)/g, "").replace(/\D/g, ""); };
  const pourEcrire = i => { if (i.type === "number") return; const v = chiffresM(i.value); i.type = "number"; i.value = v; };
  const pourMontrer = i => { const v = i.value.trim(); if (!v) { if (i.type !== "number") i.type = "number"; return; } if (i.type !== "tel") i.type = "tel"; i.value = numero(v) || v; };
  const zoneM = () => E.querySelector(".fc .im-main");
  const lignesM = () => [...(zoneM() || document).querySelectorAll(".im-l")];
  const valeurs = l => ({ p: net(l.querySelector('[data-k="p"]').value), n: net(l.querySelector('[data-k="n"]').value), t: net(l.querySelector('[data-k="t"]').value) });
  const vide = r => !r.p && !r.n && !r.t;
  const texteM = () => lignesM().map(valeurs).filter(r => !vide(r)).map(r => {
    const tel = r.t ? numero(r.t) : null;
    return ecrit({ prenom: maj(r.p), nom: maj(r.n) || null, telephone: tel, illisible: !!r.t && !tel });
  }).join("\n");
  const garde = () => { if (zoneM() && zoneM().classList.contains("im-envoi")) return; try { const L = lignesM().map(valeurs).filter(r => !vide(r)); L.length ? localStorage.setItem(MAIN, JSON.stringify(L)) : localStorage.removeItem(MAIN); } catch (x) {} };
  const relit = () => { try { return JSON.parse(localStorage.getItem(MAIN) || "[]").filter(r => r && typeof r === "object"); } catch (x) { return []; } };

  /* toujours une ligne vide en bas, et le bouton qui compte */
  function compteM() {
    const z = zoneM(); if (!z) return;
    if (z.classList.contains("im-envoi")) { z.classList.remove("im-ecrit"); return caleM(false); }   /* pendant l'envoi : ses lignes restent, rien ne se recompte */
    const L = lignesM(), der = L[L.length - 1];
    if (!der || !vide(valeurs(der))) { z.querySelector(".im-tab").insertAdjacentHTML("beforeend", ligneM()); const n = z.querySelector(".im-l:last-child"); if (der) n.classList.add("im-neuve"); }
    const b = z.querySelector(".im-ok"), texte = texteM(), r = prepare(texte, S.clientes || []), n = r.ajouts.length;
    let bil = z.querySelector(".imp-bilan");
    if (!bil) { bil = document.createElement("div"); bil.className = "imp-bilan"; bil.setAttribute("aria-live", "polite"); b.after(bil); }
    const ouvert = !!bil.querySelector("details[open]");
    bil.innerHTML = (r.deja ? `<div>${r.deja} déjà dans ta liste ou en double</div>` : "")
      + (r.verif.length ? `<details${ouvert ? " open" : ""}><summary>${r.verif.length} à vérifier · voir</summary><ul class="imp-liste">${liste(r.verif)}</ul></details>` : "");
    etatM(n, !!texte.trim());
  }

  /* le bouton compte les clientes, clavier ouvert ou fermé ; pendant l'envoi (« Un instant… »), on n'y touche pas */
  function etatM(n, ecrites) {
    const z = zoneM(), b = z.querySelector(".im-ok"), i = document.activeElement, l = i && i.closest && z.contains(i) && i.closest(".im-l");
    z.classList.toggle("im-ecrit", !!l); caleM(!!l); if (l) montreM(i);   /* « à vérifier » seulement quand elle a fini d'écrire */
    if (b.dataset.envoi) return;
    b.disabled = !ecrites;
    const mot = n ? `Ajouter ${pluriel(n, "cliente")}` : "Ajouter";
    if (b.textContent !== mot) b.textContent = mot;
  }

  /* la carte s'arrête assez haut pour que le bouton reste au-dessus du clavier (380 px avec sa barre « OK », 304 sur un petit iPhone) */
  function caleM(ecrit) {
    const z = zoneM(); if (!z) return;
    const f = z.closest(".feuille"), t = z.querySelector(".im-tab"), b = z.querySelector(".im-ok"), H = E.clientHeight, clav = !ecrit ? 60 : H > 740 ? 380 : 304;   /* clavier rangé : toute la liste se voit */
    let y = 0; for (let e = t; e && e !== f; e = e.offsetParent) y += e.offsetTop;   /* sa place dans la fenêtre, même pendant qu'elle monte */
    t.style.maxHeight = Math.max(50, H - clav - (f ? f.offsetTop : 0) - y - (parseFloat(getComputedStyle(b).marginTop) || 14) - b.offsetHeight - (H > 600 ? 8 : 4)) + "px";
  }
  /* la ligne où elle écrit est toujours visible dans la carte, et celle du dessous aussi : c'est là qu'elle touche s'il n'y a pas de numéro */
  function montreM(i) {
    const t = i.closest(".im-tab"), l = i.closest(".im-l"); if (!t || !l) return;
    const T = t.getBoundingClientRect(), k = T.height / t.offsetHeight || 1, haut = (l.getBoundingClientRect().top - T.top) / k + t.scrollTop;
    const bas = haut + Math.min((l.nextElementSibling ? 2 : 1) * l.offsetHeight, t.clientHeight);   /* pas la place pour deux : la sienne en haut, la suivante dépasse */
    if (bas > t.scrollTop + t.clientHeight) t.scrollTop = bas - t.clientHeight;
    else if (haut < t.scrollTop) t.scrollTop = haut;
  }

  /* une ligne vidée (pas celle du bas) disparaît quand on la quitte */
  function range() {
    const L = lignesM();
    L.slice(0, -1).forEach(l => { if (vide(valeurs(l)) && !l.contains(document.activeElement)) l.remove(); });
  }

  function suivante(i) {
    const tous = [...(zoneM() || document).querySelectorAll(".im-l input")], k = tous.indexOf(i);
    if (k < 0) return;
    if (k + 1 >= tous.length || (i.dataset.k === "t" && vide(valeurs(i.closest(".im-l"))))) { i.blur(); return; }
    /* le prénom vide de la ligne du bas : c'est fini, on range le clavier pour voir « Ajouter » */
    if (i.dataset.k === "p" && !i.value.trim() && i.closest(".im-l") === lignesM().pop()) { i.blur(); return; }
    if (tous[k + 1].dataset.k === "t") pourEcrire(tous[k + 1]);
    tous[k + 1].focus();
  }

  window.importMain = function () {
    const L = relit();
    ouvre(`<div class="v9s im-main"><div class="v9s-tete"><h3>Écrire mes clientes</h3><p>Une ligne par cliente</p></div>`
      + `<div class="im-tab">${L.map(ligneM).join("")}</div>`
      + `<button class="btn im-ok" type="button" disabled>Ajouter</button></div>`);
    compteM();
    /* le clavier s'ouvre tout de suite (encore dans le toucher, sinon l'iPhone refuse) */
    const p = lignesM().pop(); if (p) p.querySelector("input").focus({ preventScroll: true });
  };

  addEventListener("input", e => {
    const i = e.target; if (!i.closest || !i.closest(".fc .im-main .im-l")) return;
    if (i.dataset.k === "t") {
      const ch = i.value.replace(/\D/g, ""), avant = i.dataset.ch || "";
      i.dataset.ch = ch;
      /* 10 chiffres en 0… qui viennent d'être complétés au bout (tapés ou collés) : joli numéro et ligne d'après */
      if (/^0[1-9]\d{8}$/.test(ch) && avant.length < 10 && (i.selectionStart == null || i.selectionStart === i.value.length)) {
        compteM(); garde(); return suivante(i);   /* en sortant de la case, le numéro devient joli (focusout) */
      }
    }
    compteM(); garde();
  }, true);

  /* chiffres seuls dans la case du téléphone : l'espace, le point ou un numéro collé (« +32 470 12 34 56 ») ne la vident pas */
  addEventListener("beforeinput", e => {
    const i = e.target, d = e.data; if (d == null || !/\D/.test(d) || !i.closest || i.type !== "number" || !i.closest(".fc .im-main .im-l")) return;
    e.preventDefault();
    const v = d.trim() === "+" ? (i.value ? "" : "00") : chiffresM(d); if (!v) return;
    i.value = v.length >= 8 ? v : i.value + v;   /* un numéro entier collé remplace, un bout s'ajoute */
    i.dispatchEvent(new Event("input", { bubbles: true }));
  }, true);
  /* toucher un numéro déjà écrit : ses chiffres seuls, juste avant que le clavier s'ouvre */
  addEventListener("mousedown", e => { const i = e.target; if (i.closest && i.closest(".fc .im-main .im-l") && i.dataset.k === "t" && i !== document.activeElement) pourEcrire(i); }, true);

  addEventListener("keydown", e => {
    const i = e.target; if (e.key !== "Enter" || e.isComposing || !i.closest || !i.closest(".fc .im-main .im-l")) return;
    e.preventDefault(); suivante(i);
  }, true);

  addEventListener("focusin", e => {
    if (e.target.closest && e.target.closest(".fc .im-main .im-l")) { e.target.dataset.ch = e.target.value.replace(/\D/g, ""); montreM(e.target); setTimeout(() => { range(); compteM(); }, 0); }
  }, true);
  /* toucher le bouton ne retire pas le curseur de la case : le clavier reste ouvert */
  addEventListener("mousedown", e => { if (e.target.closest && e.target.closest(".fc .im-main .im-ok")) e.preventDefault(); }, true);
  addEventListener("focusout", e => {
    const i = e.target; if (!i.closest || !i.closest(".fc .im-main .im-l")) return;
    if (i.dataset.k === "t") pourMontrer(i);
    if (i.dataset.k !== "t" && i.value.trim()) i.value = maj(i.value);
    setTimeout(() => { range(); compteM(); garde(); }, 0);
  }, true);

  addEventListener("click", e => {
    const b = e.target.closest && e.target.closest(".fc .im-main .im-ok"); if (!b) return;
    e.stopPropagation(); e.preventDefault();
    if (b.disabled) return;
    const i = document.activeElement, ecrit = i && i.closest && i.closest(".im-main .im-l");
    if (ecrit) i.blur();
    /* touché en pleine écriture avec un numéro pas fini ou un prénom oublié : le clavier se range et « à vérifier » le dit ; un 2e toucher ajoute */
    const doute = lignesM().map(valeurs).some(r => !vide(r) && (!r.p || (r.t && !numero(r.t))));
    if (ecrit && doute) { compteM(); const d = zoneM().querySelector(".imp-bilan details"); if (d) d.open = true; b.dataset.t = Date.now(); return; }
    if (Date.now() - (b.dataset.t || 0) < 450) return;   /* deux touchers trop rapides n'ajoutent rien */
    if (ENVOI) return dit("Un instant, je les enregistre");   /* elle est sortie puis revenue pendant l'envoi */
    const z = zoneM(), texte = texteM(); garde(); z.classList.add("im-envoi"); b.dataset.envoi = "1";
    ajoute(texte, b, () => { try { localStorage.removeItem(MAIN); } catch (x) {} })
      .then(ok => { if (ok) { const v = zoneM(); if (v && v !== z && E.classList.contains("fe")) { if (texteM() === texte) ferme(); else { compteM(); garde(); } } return; }   /* rouverte entre-temps : les mêmes lignes sont enregistrées, on ferme ; une de plus, elle reste et le bouton ne compte qu'elle */
        delete b.dataset.envoi; z.classList.remove("im-envoi"); if (b.isConnected && zoneM() === z) compteM(); });
  }, true);
})();
